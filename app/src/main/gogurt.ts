/**
 * gogurt.ts — the Gogurt mod (ALL GoGurt changes live here, self-contained).
 *
 * What this is: Yogurt + a two-way AI channel, built for live interviews.
 * Jaison (2026-12-07): "the use case is I'm interviewing people for a CTO role
 * and you can ask questions to their answers in real time."
 *
 * How it works
 *   - The candidate's live words (the "them" track in asr/pipeline.ts) are
 *     streamed here in real time (partial → transient), liveness flagged by
 *     the state of the chunk (cut-open = still speaking).
 *   - GoGurt pushes those live words to the GoGurt relay on the VM
 *     (control.propertynexus.pro/gogurt) over HTTP.
 *   - The agent (Hermes/April) reads them and posts a follow-up question back;
 *     GoGurt receives it and surfaces it through `onQuestion(text)` so the app
 *     can show it (toast / transcript line / spoken via the TTS the app has).
 *
 * This is the standalone form of the "two-way street": no bridge script, no
 * local-vs-remote trap — the live words go straight out and questions come
 * straight back, built into the app. Enable with the GoGurt settings switch
 * (Settings → Gogurt → on) or env GOGURT_RELAY.
 *
 * Deliberately independent of the rest of the app: no new deps beyond Node's
 * fetch (Electron has it). If the relay is unreachable, GoGurt just stays dark
 * and the app is unchanged — recording/transcribing/summarizing all still work.
 */
/** the relay address (configured per person, see relayConfig) */
export const GOGURT_RELAY = "https://control.propertynexus.pro/gogurt"; // fallback only; relayConfig() wins
export const GOGURT_MODE = !process.env.GOGURT_OFF && true; // on by default; set GOGURT_OFF=1 to silence it
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Where the relay lives and its key are the PERSON'S OWN (a shared key in the
 * source would let anyone post cards into it). Read, once, from:
 *   1. env  GOGURT_RELAY / GOGURT_RELAY_KEY
 *   2. <userData>/gogurt.json  { "relay": "https://…/gogurt", "key": "…" }
 * No key => GoGurt stays dark and the rest of the app is unchanged.
 */
let cfg: { relay: string; key: string } | null | undefined;
function relayConfig(): { relay: string; key: string } | null {
  if (cfg !== undefined) return cfg;
  cfg = null;
  const key = process.env.GOGURT_RELAY_KEY || "";
  const relay = process.env.GOGURT_RELAY || "";
  if (key && relay) { cfg = { relay, key }; return cfg; }
  try {
    const { app } = require("electron") as typeof import("electron");
    const j = JSON.parse(readFileSync(join(app.getPath("userData"), "gogurt.json"), "utf8"));
    if (j?.key && j?.relay) cfg = { relay: String(j.relay), key: String(j.key) };
  } catch {}
  return cfg;
}
export const gogurtRelay = (): string => relayConfig()?.relay || "";
export const gogurtConfigured = (): boolean => !!relayConfig();
export const gogurtHeaders = (): Record<string, string> => ({ "Content-Type": "application/json", "X-Gogurt-Key": relayConfig()?.key || "" });
/** where live words go in the app (set by gogurtBridge) */
let liveSink: ((t: string) => void) | null = null;
export function gogurtSetLiveSink(f: (t: string) => void): void { liveSink = f; }

export interface GoGurtState {
  enabled: boolean;
  meetingId: string | null;
  lastSentMs: number;
  pendingQuestion: string | null;
}

let state: GoGurtState = { enabled: GOGURT_MODE, meetingId: null, lastSentMs: 0, pendingQuestion: null };
let onQuestion: ((q: string) => void) | null = null;
const buffered: string[] = [];

/** Reading a live utterance: Yogurt uses a trailing '~' for unsettled/transient. */
function transientOfRaw(raw: string): boolean {
  return String(raw).trim().endsWith("~");
}

const lanes: Record<string, { buf: string[]; last: number }> = { me: { buf: [], last: 0 }, them: { buf: [], last: 0 } };

function push(text: string, transient: boolean, track: 'me' | 'them' = 'them') {
  if (!state.enabled || !text.trim() || !gogurtConfigured()) return;
  const lane = lanes[track];
  const clean = text.trim();
  lane.buf.push(clean);
  if (track === 'them') { try { liveSink?.(clean); } catch {} }   // the panel shows the other side's words
  // coalesce: no more than ~1 send per 600ms per track, concatenating in between
  const now = Date.now();
  if (now - lane.last < 600) return;
  lane.last = now;
  const payload = lane.buf.splice(0).join(" ");
  try {
    void fetch(`${gogurtRelay() || GOGURT_RELAY}/live`, {
      method: "POST",
      headers: gogurtHeaders(),
      body: JSON.stringify({ meetingId: state.meetingId, track, speaker: track === "me" ? "Jaison" : "Candidate", text: payload, transient, atMs: now }),
    }).catch(() => {}); // relay down => just stay dark
  } catch {}
}

/**
 * Called by pipeline.ts on every live "them" (candidate) partial.
 * `transient` true = the chunk is still being spoken (live), false = it settled.
 */
export function gogurtLive(text: string, transient: boolean, track: 'me' | 'them' = 'them'): void {
  push(text, transient, track);
}

/** Called by pipeline.ts when a final (settled) candidate line is saved. */
export function gogurtFinal(text: string): void {
  push(text, false);
}

/** Called when a meeting starts / its meetingId becomes known. */
export function gogurtMeeting(meetingId: string | null): void {
  state.meetingId = meetingId;
}

/** Tell whether a raw live string is unsettled (Yogurt's trailing '~'). */
export function transientOf(raw: string): boolean {
  return transientOfRaw(raw);
}

// ── GoGurt's independent ear: rolling raw-PCM buffer of the candidate ──
// The main pipeline can collapse to post-meeting transcription (whisper-server
// stop). GoGurt keeps its own recent raw candidate audio so it can re-read on
// demand instead of going silent — local, no extra engine, just reliable.
const WINDOW_MS = 4000; // keep the last ~4s of candidate speech
const RATE = 48000;      // Yogurt capture rate (see capture.ts) — adjusted by pcm()
let pcmRing: Float32Array = new Float32Array(0);
let pcmStartMs = 0;

/** Called by index.ts on every raw "them" PCM buffer (before the main pipeline). */
export function gogurtPcm(ms: number, samples: Float32Array): void {
  if (!state.enabled) return;
  if (pcmRing.length === 0 || ms < pcmStartMs) {
    pcmStartMs = ms;
    pcmRing = samples.slice();
    return;
  }
  // append, truncating elders beyond WINDOW_MS
  const cap = Math.ceil((WINDOW_MS / 1000) * RATE);
  const merged = new Float32Array(Math.min(pcmRing.length + samples.length, cap));
  const drop = Math.max(0, pcmRing.length + samples.length - cap);
  const keep = Math.max(0, pcmRing.length - drop);
  merged.set(pcmRing.subarray(drop, pcmRing.length), 0);
  merged.set(samples, keep);
  pcmRing = merged;
}

/** Return a readable copy of the ring + the wall-clock ms it starts at. */
export function gogurtRing(): { startMs: number; rate: number; samples: Float32Array } {
  return { startMs: pcmStartMs, rate: RATE, samples: pcmRing.slice() };
}

/** Reset the ring (start of a meeting / meeting switch). */
export function gogurtClearRing(): void {
  pcmRing = new Float32Array(0);
  pcmStartMs = 0;
}

/** Ask GoGurt for any pending follow-up question queued for the interviewer. */
export async function gogurtPoll(): Promise<string | null> {
  if (!state.enabled) return null;
  if (state.pendingQuestion) { const q = state.pendingQuestion; state.pendingQuestion = null; return q; }
  try {
    const r = await fetch(`${gogurtRelay() || GOGURT_RELAY}/next`, { method: "GET", headers: gogurtHeaders() });
    if (!r.ok) return null;
    const j = await r.json();
    return j?.question || null;
  } catch { return null; }
}

/** Enable/disable GoGurt, and register the callback the UI uses to show questions. */
export function gogurtSetEnabled(v: boolean): void { state.enabled = v; }
export function gogurtSetQuestionCb(cb: (q: string) => void): void { onQuestion = cb; }
export function gogurtState(): Readonly<GoGurtState> { return state; }

/** Surface a question the agent posted (internal; relay /push endpoint calls this). */
export function gogurtEnqueue(q: string): void {
  state.pendingQuestion = q;
  try { onQuestion?.(q); } catch {}
}

// --- the agent->app direction: a tiny HTTP listener the relay can POST to ----
// Exposes the relay's pushback endpoint so questions arrive even if the app
// isn't polling. Standalone: the relay POSTs to /gogurt/push and the app shows it.
import { createServer } from "node:http";
let server: ReturnType<typeof createServer> | null = null;
export function gogurtListen(port = 9525): void {
  if (server) return;
  server = createServer((req, res) => {
    const u = new URL(req.url || "/", "http://x").pathname;
    if (u === "/push" && req.method === "POST") {
      let b = "";
      req.on("data", (c) => (b += c));
      req.on("end", () => {
        try { const j = JSON.parse(b); if (j?.question) gogurtEnqueue(String(j.question)); }
        catch {}
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ ok: true }));
      });
      return;
    }
    res.statusCode = 404; res.end("{}");
  });
  server.listen(port, "127.0.0.1");
}