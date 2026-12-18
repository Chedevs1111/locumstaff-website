'use client'
import { useState } from 'react'
import { site, steps } from '@/lib/site'
import { RevealImage } from './Reveal'

export function HowItWorks() {
  const [who, setWho] = useState<'practices' | 'locums'>('practices')
  return (
    <div className="how">
      <div>
        <h2>How it works</h2>
        <div className="switch" role="group" aria-label="Show steps for">
          <button aria-pressed={who === 'practices'} onClick={() => setWho('practices')}>I need a locum GP</button>
          <button aria-pressed={who === 'locums'} onClick={() => setWho('locums')}>I am a GP</button>
        </div>
        <ol className="steps" key={who}>
          {steps[who].map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
        </ol>
        <a className="btn btn-dark" href={site.register}>{who === 'practices' ? 'Register your practice' : 'Register as a locum GP'}</a>
      </div>
      <RevealImage key={who} className="how-image" src={who === 'practices' ? '/img/consulting.webp' : '/img/doctor-outdoors.webp'} alt={who === 'practices' ? 'A doctor in a white coat seated in his consulting room' : 'A smiling doctor holding a stethoscope outside a clinic'} />
    </div>
  )
}
