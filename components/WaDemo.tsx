'use client'
import { useEffect, useRef, useState } from 'react'
import { starters, steps, type Effect } from '@/lib/wa'
import { ChatHead, Phone, ProfileView } from './WaPhone'

type Line = { who: 'them' | 'us'; text: string }

/** The suggested chat, playable. Each choice also shows what the CRM and the coordinator do. */
export function WaDemo() {
  const [view, setView] = useState<'chat' | 'profile'>('chat')
  const [lines, setLines] = useState<Line[]>([])
  const [effects, setEffects] = useState<Effect[]>([])
  const [options, setOptions] = useState(starters)
  const [typing, setTyping] = useState(false)
  const picked = useRef({ place: '', when: '' })
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const scroll = useRef<HTMLDivElement>(null)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => { scroll.current?.scrollTo({ top: scroll.current.scrollHeight, behavior: 'smooth' }) }, [lines, typing])

  const choose = (label: string, next: string) => {
    if (next === 'when') picked.current.place = label
    if (next === 'needDone') picked.current.when = label.toLowerCase()
    const step = steps[next]
    const fill = (t: string) => t.replace('{place}', picked.current.place).replace('{when}', picked.current.when)
    setLines(l => [...l, { who: 'them', text: label }])
    setOptions([])
    setTyping(true)
    timer.current = setTimeout(() => {
      setTyping(false)
      setLines(l => [...l, { who: 'us', text: step.say }])
      setEffects(e => [...e, ...step.crm.map(c => ({ ...c, text: fill(c.text) }))])
      setOptions(step.options ?? [])
    }, 900)
  }
  const restart = () => { clearTimeout(timer.current); setLines([]); setEffects([]); setTyping(false); setOptions(starters) }

  return <div className="wa-demo">
    <div>
      <div className="wa-tabs" role="group" aria-label="Phone view">
        <button aria-pressed={view === 'chat'} onClick={() => setView('chat')}>Chat</button>
        <button aria-pressed={view === 'profile'} onClick={() => setView('profile')}>Business profile</button>
      </div>
      <Phone label="Preview of the suggested WhatsApp page">
        {view === 'profile' ? <ProfileView /> : <>
          <ChatHead />
          <div className="wa-chat" ref={scroll} aria-live="polite">
            {!lines.length && <p className="wa-hello">Choose a button to start the chat.</p>}
            {lines.map((l, i) => <p key={i} className={`wa-msg ${l.who}`}>{l.text}</p>)}
            {typing && <span className="wa-typing" aria-label="LocumStaff is typing"><i /><i /><i /></span>}
            {!typing && <div className="wa-options">{options.map(([label, next]) => <button key={label} onClick={() => choose(label, next)}>{label}</button>)}
              {!options.length && <button onClick={restart}>Start again</button>}</div>}
          </div>
        </>}
      </Phone>
    </div>
    <div className="wa-crm">
      <h3>What happens in the CRM</h3>
      {effects.length ? <ol>{effects.map((e, i) => <li key={i} className={e.by === 'Automatic' ? '' : 'staff'}><small>{e.by}</small>{e.text}</li>)}</ol>
        : <p>Start a chat on the phone. Each step appears here, marked as automatic or done by a coordinator.</p>}
      {lines.length > 0 && <button className="btn btn-outline btn-small" onClick={restart}>Start again</button>}
    </div>
  </div>
}
