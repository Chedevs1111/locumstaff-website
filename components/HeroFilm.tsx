'use client'
import { useEffect, useRef, useState } from 'react'

const clips = ['reception', 'stethoscope']
/** Each chapter explains one step of the service while its part of the film plays: clip, start and end (as a share of the clip). */
const chapters: [number, number, number, string, string][] = [
  [0, 0, 0.5, 'A practice needs cover', 'Post the shift with the role, dates and rate.'],
  [0, 0.5, 1, 'We show who fits', 'Registered locums, with their documents checked.'],
  [1, 0, 1, 'Your locum arrives', 'Booked, confirmed and ready to see patients.'],
]

/** Full-screen film of medical staff that tells the LocumStaff story in three captioned chapters. */
export function HeroFilm({ children }: { children: React.ReactNode }) {
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const bars = useRef<(HTMLElement | null)[]>([])
  const section = useRef<HTMLElement>(null)
  const stopped = useRef(false)
  const clip = useRef(0)
  const [now, setNow] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    stopped.current = matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => {
      const v = videos.current[clip.current]
      if (e.isIntersecting && !stopped.current) v?.play().catch(() => {})
      else v?.pause()
    }, { threshold: 0.2 })
    if (section.current) io.observe(section.current)
    return () => io.disconnect()
  }, [])

  const show = (chapter: number) => {
    const [next, from] = chapters[chapter]
    const v = videos.current[next]!
    if (next !== clip.current) videos.current[clip.current]?.pause()
    clip.current = next
    if (v.duration) v.currentTime = from * v.duration
    else v.currentTime = 0
    setNow(chapter)
    if (!stopped.current) v.play().catch(() => {})
  }
  const tick = (index: number) => {
    const v = videos.current[index]!
    if (index !== clip.current || !v.duration) return
    const at = v.currentTime / v.duration
    const chapter = chapters.findIndex(([c, from, to]) => c === index && at >= from && at < to)
    if (chapter < 0) return
    setNow(chapter)
    const [, from, to] = chapters[chapter]
    const bar = bars.current[chapter]
    if (bar) bar.style.transform = `scaleX(${(at - from) / (to - from)})`
  }
  const toggle = () => {
    const v = videos.current[clip.current]!
    stopped.current = !v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <section className="film" ref={section}>
      {clips.map((name, i) => (
        <video key={name} ref={v => { videos.current[i] = v }} className={chapters[now][0] === i ? 'on' : ''} muted playsInline preload={i ? 'metadata' : 'auto'} poster={`/video/${name}.jpg`} aria-hidden="true"
          onTimeUpdate={() => tick(i)} onEnded={() => show(i ? 0 : 2)}
          onPlay={() => setPlaying(true)} onPause={() => { if (clip.current === i) setPlaying(false) }}>
          <source src={`/video/${name}.mp4`} type="video/mp4" />
        </video>
      ))}
      <div className="wrap film-copy">{children}</div>
      <div className="wrap film-foot">
        <ol className="film-chapters">
          {chapters.map(([, , , title, text], i) => (
            <li key={title}>
              <button onClick={() => show(i)} aria-current={now === i ? 'step' : undefined}>
                <span className="film-bar"><i key={now === i ? 'on' : 'off'} ref={b => { bars.current[i] = b }} /></span>
                <strong>{title}</strong><span>{text}</span>
              </button>
            </li>
          ))}
        </ol>
        <button className="film-toggle" onClick={toggle} aria-label={playing ? 'Pause film' : 'Play film'}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={playing ? 'M7 5h3v14H7zM14 5h3v14h-3z' : 'M8 5l11 7-11 7z'} /></svg>
        </button>
      </div>
    </section>
  )
}
