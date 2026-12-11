/**
 * gogurtBridge — the real-time tunnel between the app and the GoGurt relay on the VM.
 *   app -> relay : gogurt.ts posts the candidate's live words (see push()).
 *   relay -> app : this polls /next every 1.5s and hands each card to the renderer.
 * `send` is injected (electron's webContents.send fan-out in production, a stub in tests).
 */
import { GOGURT_RELAY, gogurtConfigured, gogurtHeaders, gogurtRelay, gogurtSetLiveSink, gogurtState } from './gogurt'

export interface Card { quote: string; question: string; at: string; ask?: boolean }

export function startGoGurtBridge(send: (channel: string, payload: unknown) => void, pollMs = 1500) {
  const queue: Card[] = []
  let connected: boolean | null = null
  // re-sent every tick: a window that opens later (the widget) would otherwise miss a one-time status
  const setConnected = (v: boolean) => { connected = v; send('gogurt:status', { connected: v, configured: gogurtConfigured() }) }
  gogurtSetLiveSink(t => send('gogurt:live', t))
  let stopped = false
  const tick = async () => {
    if (stopped) return
    try {
      if (gogurtState().enabled && gogurtConfigured()) {
        const r = await fetch(`${gogurtRelay() || GOGURT_RELAY}/next`, { headers: gogurtHeaders() })
        setConnected(r.ok)
        if (r.ok) {
          const c = (await r.json()) as Partial<Card>
          if (c?.question) { const card = { quote: c.quote || '', question: c.question, at: c.at || '', ask: c.ask }; queue.push(card); send('gogurt:card', card) }
        }
      }
    } catch { setConnected(false) }
    if (!gogurtConfigured()) setConnected(false)
    if (!stopped) setTimeout(tick, pollMs)
  }
  void tick()
  return { queued: () => queue.slice(-20), stop: () => { stopped = true }, status: () => connected }
}
