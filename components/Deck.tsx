'use client'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Mark } from './Logo'

export type Slide = { title: string; text: string; gain?: string; scene?: React.ReactNode; actions?: React.ReactNode }
const SECONDS = 9

/** Animated slides. Slides without a scene are full-width covers. Each slide replays its scene when it opens. */
export function Deck({ slides, exit }: { slides: Slide[]; exit: string }) {
  const [i, setI] = useState(0)
  const [back, setBack] = useState(false)
  const [playing, setPlaying] = useState(false)
  const touch = useRef(0)
  const last = slides.length - 1

  const go = useCallback((to: number) => {
    const next = Math.max(0, Math.min(to, last))
    setBack(next < i)
    setI(next)
  }, [i, last])
  const turn = (to: number) => { setPlaying(false); go(to) }

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const step = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]
      if (step) { setPlaying(false); go(i + step) }
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [go, i])
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => { if (i + 1 >= last) setPlaying(false); go(i + 1) }, (i ? SECONDS : 3) * 1000)
    return () => clearTimeout(t)
  }, [playing, i, last, go])

  const s = slides[i]
  return <main className="deck" onTouchStart={e => { touch.current = e.touches[0].clientX }} onTouchEnd={e => {
    const moved = e.changedTouches[0].clientX - touch.current
    if (Math.abs(moved) > 60) turn(i + (moved < 0 ? 1 : -1))
  }}>
    <div className="deck-glow" style={{ transform: `translateX(${i * -7}%)` }} aria-hidden="true" />
    <div className={`slide ${s.scene ? '' : 'cover'} ${back ? 'from-left' : ''}`} key={i} aria-live={playing ? 'off' : 'polite'}>
      <div className="slide-copy">
        {i === 0 && <Mark size={120} animate />}
        <h1>{s.title.split(' ').map((w, n) => <span className="word" key={n}><span style={{ animationDelay: `${0.1 + n * 0.07}s` }}>{w}</span>{' '}</span>)}</h1>
        <p>{s.text}</p>
        {s.gain && <p className="gain">{s.gain}</p>}
        {s.actions && <div className="actions">{s.actions}</div>}
        {i === 0 && <div className="actions"><button className="btn btn-gold" onClick={() => { setPlaying(true); go(1) }}>Play presentation</button></div>}
      </div>
      {s.scene && <div className="stage" aria-hidden="true">{s.scene}</div>}
    </div>
    <nav aria-label="Slides">
      <Link href={exit}>Exit</Link>
      <div className="dots">{slides.map((x, n) => <button key={x.title} aria-label={`Slide ${n + 1}: ${x.title}`} aria-current={n === i ? 'step' : undefined} onClick={() => turn(n)}><i className={n < i ? 'done' : n === i && playing ? 'run' : n === i ? 'done' : ''} style={{ animationDuration: `${SECONDS}s` }} /></button>)}</div>
      <button onClick={() => { if (!playing && i === last) go(0); setPlaying(!playing) }}>{playing ? 'Pause' : 'Play'}</button>
      <button onClick={() => turn(i - 1)} disabled={i === 0}>Back</button>
      <button onClick={() => turn(i + 1)} disabled={i === last}>Next</button>
    </nav>
  </main>
}
