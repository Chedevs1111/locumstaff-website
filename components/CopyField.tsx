'use client'
import { useState } from 'react'

export function CopyField({ label, value, note }: { label: string; value: string; note: string }) {
  const [said, setSaid] = useState('')
  const copy = () => navigator.clipboard.writeText(value).then(() => setSaid('Copied'), () => setSaid('Select the text to copy it'))
  return <div className="wa-field"><div><h3>{label}</h3><small>{note}</small></div><p>{value}</p>
    <button className="btn btn-dark btn-small" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`}><span aria-live="polite">{said || 'Copy'}</span></button></div>
}
