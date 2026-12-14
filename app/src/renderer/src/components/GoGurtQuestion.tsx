/**
 * GoGurtQuestion — the AI follow-up panel shown on the live meeting surfaces.
 *
 * Jaison (2026-12-07): show "the questions you've answered or want to ask from
 * what they said in quotes." So every GoGurt card is:
 *     "They said:  '…the candidate's own words…'"
 *       → April's question / follow-up
 * The quoted base is pulled from the candidate's LIVE words (what we streamed),
 * so the interviewer sees exactly which answer the question is grounded in.
 *
 * Surfaces it mounts on: the Widget (minimized / chat-box), the notch, and the
 * expanded meeting view — same component, three hosts. Reads from the GoGurt
 * IPC bridge (`window.yogurt.gogurt`), which the main process wires to the
 * relay. If no questions are queued it shows the live candidate words rolling
 * in, so the interviewer never waits for a prompt to know GoGurt is listening.
 */
import { useEffect, useRef, useState } from 'react'
import { t } from '../../../shared/i18n'
import { AskBubble, ArrowUpRight } from '../components/Icons'
import './gogurt.css'

export interface GoGurtCard {
  /** the candidate's words this question is grounded in (quoted) */
  quote: string
  /** the question / comment April is offering about that quote */
  question: string
  /** iso timestamp when it was made */
  at: string
  /** true if this is a question to ask, false if a comment/answer */
  ask?: boolean
}

// read lazily: tests import the widget without a window (node), and the bridge is only there in Electron
const bridge = () => (typeof window === 'undefined' ? undefined : (window as any).yogurt?.gogurt)

export function GoGurtQuestionPanel({ compact = false }: { compact?: boolean }) {
  const [cards, setCards] = useState<GoGurtCard[]>([])
  const [live, setLive] = useState('')
  const [conn, setConn] = useState<boolean | null>(null)
  const [cfg, setCfg] = useState(true)
  const stick = useRef(true)
  const scroll = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let alive = true
    const GO = bridge()
    if (!GO) return
    // live candidate words rolling in
    const offStatus = GO.onStatus?.((s: { connected: boolean; configured: boolean }) => { if (alive) { setConn(s.connected); setCfg(s.configured) } })
    const offLive = GO.onLive((w: string) => { if (alive) setLive(w) })
    // new April cards (quote + question)
    const offCard = GO.onCard((c: GoGurtCard) => { if (alive) { setCards(x => [...x, c]) } })
    void GO.queued?.().then((q: GoGurtCard[]) => { if (alive && q?.length) setCards(q) })
    return () => { alive = false; offLive?.(); offCard?.(); offStatus?.() }
  }, [])

  return (
    <div className="gogurt-panel" data-testid="gogurt-panel" data-compact={compact || undefined} role="region" aria-label={t('AI follow-up')}>
      <div className="gogurt-head"><span className="gogurt-brand">GoGurt</span><span className="gogurt-status" data-on={conn === true || undefined}>{!cfg ? t('not set up: add gogurt.json') : conn === null ? t('connecting…') : conn ? t('connected') : t('offline')}</span></div>
      {cards.length > 0 && (
        <div ref={scroll} className="gogurt-cards" role="log" onWheel={e => { stick.current = (e.currentTarget.scrollHeight - e.currentTarget.scrollTop - e.currentTarget.clientHeight) < 24 }}>
          {cards.map((c, i) => (
            <div key={i} className="gogurt-card" data-ask={c.ask || undefined}>
              <div className="gogurt-quote"><span aria-hidden="true"><ArrowUpRight size={12} /></span><p dir="auto">“{c.quote}”</p></div>
              <div className="gogurt-q">
                <span className="gogurt-ask-icon" aria-hidden="true"><AskBubble size={13} /></span>
                <p dir="auto">{c.question}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {(live || cards.length === 0) && (
        <div className="gogurt-live" aria-live="off">
          <span className="gogurt-live-dot" aria-hidden="true" />
          <span className="gogurt-live-label">{cards.length === 0 ? t('GoGurt listening…') : t('Live')}</span>
          <span className="gogurt-live-words" dir="auto">{live}</span>
        </div>
      )}
    </div>
  )
}
