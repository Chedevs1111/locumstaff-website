'use client'
import { useState } from 'react'

const cards = [
  ['gp', 'General practice', 'Cover for leave, sick days and busy seasons.', ['HPCSA registration', 'Independent practice status', 'Indemnity cover']],
  ['dental', 'Dental practice', 'Dentists, therapists and hygienists.', ['HPCSA registration', 'Category of practice', 'Indemnity cover']],
  ['pharmacy', 'Pharmacy', 'Pharmacists and pharmacy assistants.', ['SAPC registration', 'Assistant category', 'Identity document']],
  ['nursing', 'Nursing practice', 'Professional, enrolled and auxiliary nurses.', ['SANC registration', 'Current annual practising certificate', 'Specialty training']],
  ['hospital', 'Hospitals and clinics', 'Ward, theatre and emergency cover.', ['Council registration', 'Unit experience', 'References']],
] as const

// The card leans towards the pointer.
const lean = (e: React.PointerEvent<HTMLButtonElement>) => {
  const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - left) / width - 0.5) * 14}deg`)
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - top) / height) * 10}deg`)
}

export function FlipCards() {
  const [flipped, setFlipped] = useState<string | null>(null)
  return (
    <div className="flips">
      {cards.map(([id, title, text, checks]) => (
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
