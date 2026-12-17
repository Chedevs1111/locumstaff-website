'use client'
import { useEffect, useRef, useState } from 'react'

/** True from the first time the element scrolls into view. */
export function useSeen<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen] as const
}

/** Image that opens from the side the first time it scrolls into view. */
export function RevealImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>()
  return <div ref={ref} className={`reveal ${seen ? 'seen' : ''} ${className}`}><img src={src} alt={alt} loading="lazy" /></div>
}
