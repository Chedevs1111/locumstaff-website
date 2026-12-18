'use client'
import { useState } from 'react'

const cards = {
  practices: [
    ['consulting', 'Planned leave', 'Book cover before your doctor goes away.', ['Dates and hours', 'Your rate', 'Address and parking']],
    ['phone', 'Sick days', 'Post the shift as soon as you know.', ['Start time', 'Your rate', 'Who to ask for on arrival']],
    ['gp', 'Busy seasons', 'Add a GP while demand is high.', ['How many days', 'Your rate', 'Expected patient numbers']],
  ],
  locums: [
    ['gp', 'HPCSA registration', 'We check this before your first booking.', ['Your registration number', 'Proof that it’s current']],
    ['consulting', 'Independent practice', 'Shows you can work without supervision.', ['Your registration category', 'Any conditions on it']],
    ['phone', 'Indemnity cover', 'It must be valid on the day of the shift.', ['Your certificate', 'Its expiry date']],
  ],
} as const

// The card leans towards the pointer.
const lean = (e: React.PointerEvent<HTMLButtonElement>) => {
  const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - left) / width - 0.5) * 14}deg`)
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - top) / height) * 10}deg`)
}

export function FlipCards({ who }: { who: 'practices' | 'locums' }) {
  const [flipped, setFlipped] = useState<string | null>(null)
  return (
    <div className="flips">
      {cards[who].map(([id, title, text, checks]) => (
        <button key={id} className="flip" onPointerMove={lean} aria-pressed={flipped === id} onClick={() => setFlipped(flipped === id ? null : id)}>
          <span className="flip-inner">
            <span className="flip-front"><img src={`/img/${id}.webp`} alt="" loading="lazy" /><strong>{title}</strong></span>
            <span className="flip-back">
              <strong>{title}</strong><span>{text}</span>
              <span className="flip-checks"><b>Have these ready</b>{checks.map(c => <span key={c}>{c}</span>)}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
