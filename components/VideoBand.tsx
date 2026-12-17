'use client'
import { useEffect, useRef, useState } from 'react'

/** Muted footage that plays only while visible, with a pause control, and never autoplays under reduced motion. */
export function VideoBand({ name, children }: { name: string; children: React.ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null)
  const stopped = useRef(false)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    stopped.current = matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  const toggle = () => {
    const v = ref.current!
    stopped.current = !v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
  return (
    <section className="video-band">
      <video ref={ref} muted loop playsInline preload="none" poster={`/video/${name}.jpg`} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-hidden="true">
        <source src={`/video/${name}.mp4`} type="video/mp4" />
      </video>
      <div className="wrap video-copy">{children}</div>
      <button className="video-toggle" onClick={toggle}>{playing ? 'Pause video' : 'Play video'}</button>
    </section>
  )
}
