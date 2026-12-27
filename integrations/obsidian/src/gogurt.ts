// Talks to GoGurt on this computer: starts the helper the installed app ships and speaks MCP to it over stdio,
// one JSON-RPC message a line. Nothing goes over the network.
import { spawn } from "node:child_process";
import { findHelper } from "./find.ts";

export class GoGurtError extends Error {}

export const problems = {
  missing:
    "GoGurt isn't installed on this computer, or hasn't been opened yet. Install it from yogurt.so, open it once, then try again.",
  closed: "GoGurt isn't open. Open GoGurt, then try again.",
  access:
    "GoGurt isn't sharing your meetings with other apps yet. In GoGurt, open Settings › Connections, turn on “Let AI apps read your meetings”, then try again.",
  slow: "GoGurt didn't answer in time. Make sure it's open, then try again.",
  broken: "GoGurt didn't answer. Make sure it's open and up to date, then try again.",
};

/** Only tools that read: this plugin never changes anything in GoGurt. */
type Read = "list_meetings" | "get_meeting" | "export_meeting";
export type GoGurt = { call(name: Read, args?: Record<string, unknown>): Promise<string>; close(): void };

/** The installed GoGurt, ready to answer. */
export function openGoGurt(): Promise<GoGurt> {
  const helper = findHelper();
  if (!helper) return Promise.reject(new GoGurtError(problems.missing));
  return connect(helper);
}

export async function connect(command: string, args: string[] = [], env: NodeJS.ProcessEnv = process.env): Promise<GoGurt> {
  // never start GoGurt by itself: the person opens it
  const child = spawn(command, args, { env: { ...env, GOGURT_MCP_NO_LAUNCH: "1" }, windowsHide: true });
  const waiting = new Map<number, { resolve: (r: any) => void; reject: (e: Error) => void }>();
  let next = 1;
  let stderr = "";
  let ended: GoGurtError | undefined;
  const end = (error: GoGurtError) => {
    ended ??= error;
    for (const w of waiting.values()) w.reject(ended);
    waiting.clear();
  };
  child.on("error", (e: NodeJS.ErrnoException) =>
    end(new GoGurtError(e.code === "ENOENT" || e.code === "EACCES" ? problems.missing : problems.broken)),
  );
  child.on("close", () => end(new GoGurtError(/isn't running|is closed/i.test(stderr) ? problems.closed : problems.broken)));
  child.stdin.on("error", () => undefined);
  child.stderr.setEncoding("utf8").on("data", (d: string) => (stderr = (stderr + d).slice(-4096)));
  let buffer = "";
  child.stdout.setEncoding("utf8").on("data", (d: string) => {
    buffer += d;
    let i;
    while ((i = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, i).trim();
      buffer = buffer.slice(i + 1);
      if (!line) continue;
      let message;
      try {
        message = JSON.parse(line);
      } catch {
        continue;
      }
      const w = waiting.get(message.id);
      if (!w) continue;
      waiting.delete(message.id);
      if (message.error) w.reject(new GoGurtError(problems.broken));
      else w.resolve(message.result);
    }
  });

  const ask = (method: string, params: object, ms: number) =>
    new Promise<any>((resolve, reject) => {
      if (ended) return reject(ended);
      const id = next++;
      const timer = setTimeout(() => {
        waiting.delete(id);
        reject(new GoGurtError(problems.slow));
      }, ms);
      const done = <T>(f: (v: T) => void) => (v: T) => (clearTimeout(timer), f(v));
      waiting.set(id, { resolve: done(resolve), reject: done(reject) });
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    });
  const close = () => {
    child.stdin.end();
    if (child.exitCode !== null || child.signalCode !== null) return;
    // the helper ends when its input does; this is for one that hangs. Obsidian's timers are the browser's: no unref.
    const timer = setTimeout(() => child.kill(), 2000);
    child.once("close", () => clearTimeout(timer));
  };

  try {
    await ask("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "gogurt-obsidian", version: "0.1.0" } }, 10_000);
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  } catch (e) {
    close();
    throw e;
  }
  return {
    close,
    async call(name, args = {}) {
      const result = await ask("tools/call", { name, arguments: args }, 30_000);
      const text = (result?.content ?? []).map((part: { text?: string }) => part.text ?? "").join("\n");
      if (!result?.isError) return text;
      if (/connecting AI apps turned off/i.test(text)) throw new GoGurtError(problems.access);
      if (/isn't running|is closed/i.test(text)) throw new GoGurtError(problems.closed);
      throw new GoGurtError(`GoGurt couldn't do that: ${text}`);
    },
  };
}
