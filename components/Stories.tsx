'use client'
import Link from 'next/link'
import { ConfirmScene, RaceScene } from './Scenes'
import { useSeen } from './Reveal'
import '@/app/present/deck.css'

function Story({ href, title, text, children }: { href: string; title: string; text: string; children: React.ReactNode }) {
  const [ref, seen] = useSeen<HTMLAnchorElement>(0.35)
  return <Link ref={ref} href={href} className="story">
    <span className="stage" aria-hidden="true">{seen && children}</span>
    <strong>{title}</strong><span>{text}</span><b className="btn btn-dark">Watch the presentation</b>
  </Link>
}

/** Links to the two presentations. Each plays one of its scenes when it scrolls into view. */
export function Stories() {
  return <div className="stories">
    <Story href="/present/app/" title="How the app works" text="From open shift to booked locum."><ConfirmScene /></Story>
    <Story href="/present/" title="How the WhatsApp CRM works" text="Two locums say yes. Only one gets the shift."><RaceScene /></Story>
  </div>
}
