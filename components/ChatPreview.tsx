'use client'
import { useSeen } from './Reveal'

const lines: [string, string][] = [
  ['us', 'GP shift in Centurion tomorrow, 08:00 to 17:00. Reply YES to take it.'],
  ['them', 'YES'],
  ['us', 'It’s held for you. We’ll confirm with the practice now.'],
  ['us', 'Confirmed. Directions and parking are in your app.'],
]
export function ChatPreview() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4)
  return <div ref={ref} className={seen ? 'chat-preview seen' : 'chat-preview'} role="img" aria-label="Example WhatsApp chat: a shift is offered, the locum replies YES, and the booking is confirmed">
    {lines.map(([who, t], i) => <p key={t} className={who} style={{ animationDelay: `${0.3 + i * 0.7}s` }}>{t}</p>)}
  </div>
}
