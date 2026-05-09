/**
 * NeuArena Game — Main Component
 *
 * This file is your game. Build everything here (or import sub-components).
 * The NeuArena SDK is already loaded via index.html — use window.NeuArena.
 *
 * Quick reference:
 *   onReady(ctx)          ctx.role = 'facilitator' | 'participant'
 *                         ctx.content.questions = [{ id, text, answer, options:[{id,text}], explanation }]
 *                         ctx.participantName, ctx.sessionId, ctx.joinCode
 *
 *   onEvent(event, data)  'na:next'            → data.questionIndex
 *                         'na:reveal'          → data.correctAnswer, data.explanation, data.leaderboard
 *                         'na:feedback'        → data.correct (boolean) — private, only this participant
 *                         'na:answer_received' → data.count (facilitator only)
 *
 *   NeuArena.emit(event, data)
 *     Participant: 'na:answer' { questionId, answer }   ← answer = option.id ('A','B','C','D')
 *     Facilitator: 'na:reveal' { questionId, correctAnswer, explanation }
 *     Facilitator: 'na:next'   { questionIndex }
 *
 * Rules:
 *   ❌ Do NOT hardcode questions — use ctx.content.questions
 *   ❌ Do NOT track scores — platform scores on every na:reveal automatically
 *   ❌ Do NOT call NeuArena.end() — NeuArena side panel ends the session
 *   ❌ Do NOT emit option.text as answer — always emit option.id ('A','B','C','D')
 */

import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window { NeuArena: any }
}

type Option   = { id: string; text: string }
type Question = { id: string; text: string; answer: string; options: Option[]; explanation: string }

export function Game() {
  const ctxRef  = useRef<any>(null)
  const [ready, setReady] = useState(false)
  const [role,  setRole]  = useState<'facilitator' | 'participant' | null>(null)

  useEffect(() => {
    // Wait for SDK to load (injected via <script> in index.html)
    const tryInit = () => {
      if (!window.NeuArena?.init) { setTimeout(tryInit, 100); return }
      window.NeuArena.init({
        onReady(ctx: any) {
          ctxRef.current = ctx
          setRole(ctx.role)
          setReady(true)
        },
        onEvent(event: string, data: any) {
          // TODO: handle na:next, na:reveal, na:feedback, na:answer_received
          console.log('[Game] event:', event, data)
        },
        onEnd(payload: any) {
          // TODO: show final leaderboard from payload.leaderboard
          console.log('[Game] session ended', payload)
        },
        onPause()  { /* TODO: show paused overlay  */ },
        onResume() { /* TODO: hide paused overlay  */ },
      })
    }
    tryInit()
  }, [])

  if (!ready) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <p style={{ color: '#94a3b8', letterSpacing: '0.2em', fontSize: 14 }}>CONNECTING…</p>
      </div>
    )
  }

  if (role === 'facilitator') {
    return <FacilitatorView ctx={ctxRef.current} />
  }

  return <ParticipantView ctx={ctxRef.current} />
}

function FacilitatorView({ ctx }: { ctx: any }) {
  const questions: Question[] = ctx?.content?.questions ?? []
  return (
    <div style={{ padding: 32, maxWidth: 800, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Facilitator Console</h1>
      <p style={{ color: '#94a3b8', marginBottom: 24 }}>{questions.length} questions loaded</p>
      {/* TODO: build facilitator UI */}
      <p style={{ color: '#475569', fontSize: 14 }}>
        Replace this with your facilitator UI. Emit <code>na:next</code> and <code>na:reveal</code>.
      </p>
    </div>
  )
}

function ParticipantView({ ctx }: { ctx: any }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 24 }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: '#94a3b8', marginBottom: 8 }}>Welcome, {ctx?.participantName ?? 'Player'}</p>
        <h2 style={{ fontSize: 20, fontWeight: 600 }}>Waiting for the facilitator to begin…</h2>
        {/* TODO: build participant waiting + question UI */}
        <p style={{ color: '#475569', fontSize: 14, marginTop: 16 }}>
          Replace this with your participant UI. Listen for <code>na:next</code> to show questions.
        </p>
      </div>
    </div>
  )
}
