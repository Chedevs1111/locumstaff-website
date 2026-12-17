'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { chapters } from '@/lib/tour'
import { Mark } from './Logo'

const last = chapters.length + 1
export function Deck() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') setI(n => Math.min(n + 1, last))
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') setI(n => Math.max(n - 1, 0))
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])
  const c = chapters[i - 1]
  return <main className="deck">
    <div className="slide" key={i} aria-live="polite">
      {i === 0 && <div className="cover"><Mark size={110} animate /><h1>The WhatsApp CRM for locum staffing</h1><p>From “our doctor is off sick” to a confirmed, verified locum.</p></div>}
      {c && <><div className="slide-copy"><h1>{c.title}</h1><p>{c.body}</p><p className="gain">{c.gain}</p></div><img src={`/crm/${c.view}.webp`} alt={`CRM screen: ${c.title}`} /></>}
      {i === last && <div className="cover"><h1>Going live takes three decisions</h1><ol><li>Which number to register with Meta’s official WhatsApp Cloud API</li><li>Where the database is hosted, and who can see it</li><li>Who owns the inbox during and after hours</li></ol><Link className="btn btn-gold" href="/crm/">Open the demo</Link></div>}
    </div>
    <nav aria-label="Slides"><Link href="/whatsapp/">Exit</Link><span>{i + 1} / {last + 1}</span><button onClick={() => setI(i - 1)} disabled={i === 0}>Back</button><button onClick={() => setI(i + 1)} disabled={i === last}>Next</button></nav>
  </main>
}
