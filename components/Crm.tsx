'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { automations as seedRules, chats as seedChats, locums, shifts as seedShifts, type Chat, type Message } from '@/lib/crm-data'
import { blockers, claim, credentialState, privacyIssue, type Shift } from '@/lib/crm-rules'
import { chapters, type View } from '@/lib/tour'
import { Mark } from './Logo'

const views: [View, string][] = [['today', 'Today'], ['inbox', 'Inbox'], ['shifts', 'Shifts'], ['offer', 'Offer a shift'], ['locums', 'Locums'], ['automations', 'Automations']]
const columns: [Shift['status'], string][] = [['open', 'Open'], ['offered', 'Offered'], ['held', 'Held'], ['filled', 'Filled']]
const locumName = (id?: string) => locums.find(l => l.id === id)?.name
const days = (n: number) => n <= 0 ? 'Expired' : `${n} days`
const initials = (name: string) => name.replace(/^(Dr|Sr) /, '').split(' ').map(w => w[0]).slice(0, 2).join('')

/** Runs a state change as a view transition, so shift cards glide to their new place. */
function glide(change: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  document.startViewTransition(() => flushSync(change)).ready.catch(() => {}) // a newer change can skip this one
}

export function Crm() {
  const [view, setView] = useState<View>('today')
  const [shifts, setShifts] = useState(seedShifts)
  const [chats, setChats] = useState(seedChats)
  const [rules, setRules] = useState(seedRules)
  const [chatId, setChatId] = useState('p1')
  const [chatOpen, setChatOpen] = useState(false) // phones show the list or the chat, not both
  const [offerId, setOfferId] = useState('s1')
  const [replies, setReplies] = useState<Record<string, string>>({})
  const [tour, setTour] = useState<number | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const shiftsRef = useRef(shifts)

  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1)
      if (views.some(([v]) => v === h)) setView(h as View)
      if (h === 'tour') setTour(0)
    }
    read()
    addEventListener('hashchange', read)
    const pending = timers.current
    return () => { removeEventListener('hashchange', read); pending.forEach(clearTimeout) }
  }, [])

  const go = (v: View) => { history.replaceState(null, '', `#${v}`); glide(() => setView(v)) }
  const tourTo = (i: number | null) => { setTour(i); if (i !== null) go(chapters[i].view) }
  const saveShifts = (next: Shift[]) => { shiftsRef.current = next; setShifts(next) }
  const patchShift = (s: Shift) => saveShifts(shiftsRef.current.map(x => x.id === s.id ? s : x))

  function post(id: string, message: Omit<Message, 'at'>) {
    setChats(cs => {
      const known = cs.find(c => c.id === id)
      const l = locums.find(x => x.id === id)
      const base: Chat | undefined = known ?? (l && { id, name: l.name, about: `${l.role}, ${l.city}`, locumId: id, unread: 0, owner: 'You', windowOpen: false, messages: [] })
      if (!base) return cs
      const theirs = message.from === 'them'
      const next = { ...base, unread: base.unread + (theirs ? 1 : 0), windowOpen: base.windowOpen || theirs, messages: [...base.messages, { ...message, at: 'Now' }] }
      return [next, ...cs.filter(c => c.id !== id)]
    })
  }

  function openChat(id: string) {
    setChatId(id); setChatOpen(true)
    setChats(cs => cs.map(c => c.id === id ? { ...c, unread: 0 } : c))
    go('inbox')
  }

  function sendOffer(shift: Shift) {
    const matches = locums.filter(l => blockers(l, shift).length === 0)
    patchShift({ ...shift, status: 'offered' })
    setReplies(Object.fromEntries(matches.map(l => [l.id, 'Delivered'])))
    matches.forEach(l => post(l.id, { from: 'us', text: `${shift.role} shift in ${shift.city}, ${shift.when.toLowerCase()}, ${shift.hours}. Reply YES to take it.` }))
    // Simulated replies: every match answers YES in turn, and only the first can hold the shift.
    matches.forEach((l, i) => timers.current.push(setTimeout(() => {
      const current = shiftsRef.current.find(s => s.id === shift.id)!
      const result = claim(current, l.id)
      if (result.won) patchShift(result.shift)
      setReplies(r => ({ ...r, [l.id]: result.won ? 'YES, shift held' : 'YES, told it’s taken' }))
      post(l.id, { from: 'them', text: 'YES' })
      post(l.id, { from: 'auto', text: result.won ? 'It’s held for you. We’ll confirm with the practice now.' : 'Thanks. This shift was just taken. We’ll keep you posted on the next one.' })
    }, 1600 + i * 1500)))
  }

  function confirm(shift: Shift) {
    glide(() => patchShift({ ...shift, status: 'filled' }))
    if (shift.locumId) post(shift.locumId, { from: 'us', text: `Confirmed: ${shift.facility}, ${shift.when.toLowerCase()}, ${shift.hours}.` })
  }

  function reset() {
    timers.current.forEach(clearTimeout); timers.current.length = 0
    saveShifts(seedShifts); setChats(seedChats); setRules(seedRules); setReplies({}); setOfferId('s1'); setChatId('p1'); setChatOpen(false)
  }

  const unread = chats.reduce((n, c) => n + c.unread, 0)
  const expiring = locums.filter(l => credentialState(Math.min(l.registrationDays, l.indemnityDays)) !== 'valid')
  const offer = shifts.find(s => s.id === offerId)!
  const startOffer = (id: string) => { setOfferId(id); setReplies({}); go('offer') }

  return (
    <div className="crm">
      <nav className="rail" aria-label="CRM">
        <Link href="/" className="rail-logo" aria-label="Back to the LocumStaff site"><Mark size={34} animate /></Link>
        {views.map(([id, label]) => (
          <button key={id} aria-current={view === id ? 'page' : undefined} className={tour !== null && view === id ? 'spot' : ''} onClick={() => go(id)}>
            {label}{id === 'inbox' && unread > 0 && <em aria-label={`${unread} unread`}>{unread}</em>}
          </button>
        ))}
      </nav>
      <main className="crm-main">
        <div className="demo-bar"><span>Demo with fictional people. Nothing is sent to WhatsApp.</span><button onClick={() => tourTo(0)}>Take the tour</button><button onClick={reset}>Reset demo</button></div>
        {view === 'today' && <Today shifts={shifts} unreadChats={chats.filter(c => c.unread)} expiring={expiring} onOffer={startOffer} onChat={openChat} onConfirm={confirm} onLocums={() => go('locums')} />}
        {view === 'inbox' && <Inbox chats={chats} chatId={chatId} open={chatOpen} onOpen={openChat} onBack={() => setChatOpen(false)} onPost={post} onAssign={(id, owner) => setChats(cs => cs.map(c => c.id === id ? { ...c, owner } : c))} />}
        {view === 'shifts' && <section className="pane"><h1>Shifts</h1><div className="board">{columns.map(([status, label]) => {
          const list = shifts.filter(s => s.status === status)
          return <div key={status} className={`column ${status}`}><h2>{label} <small>{list.length}</small></h2>{list.map(s => <ShiftCard key={s.id} shift={s} onOffer={startOffer} onConfirm={confirm} />)}{!list.length && <p className="empty">None right now</p>}</div>
        })}</div></section>}
        {view === 'offer' && <Offer shifts={shifts} shift={offer} replies={replies} onPick={id => { setOfferId(id); setReplies({}) }} onSend={sendOffer} onConfirm={confirm} />}
        {view === 'locums' && <section className="pane"><h1>Locums</h1><div className="table-scroll"><table><thead><tr><th>Name</th><th>Profession</th><th>Area</th><th>Registration</th><th>Indemnity</th><th>WhatsApp</th></tr></thead><tbody>
          {locums.map(l => <tr key={l.id}><td><strong>{l.name}</strong></td><td>{l.role}</td><td>{l.city}</td><td><Credential label={l.council} n={l.registrationDays} /></td><td><Credential n={l.indemnityDays} /></td><td>{l.optedIn ? 'Opted in' : 'No opt-in'}</td></tr>)}
        </tbody></table></div></section>}
        {view === 'automations' && <section className="pane"><h1>Automations</h1><ul className="rules">{rules.map(r => <li key={r.id}><div><strong>{r.name}</strong><p><b>When</b> {r.when}</p><p><b>Then</b> {r.then}</p></div>
          <button role="switch" aria-checked={r.on} aria-label={r.name} onClick={() => setRules(rs => rs.map(x => x.id === r.id ? { ...x, on: !x.on } : x))}><i /></button></li>)}</ul></section>}
      </main>
      {tour !== null && <aside className="tour" role="dialog" aria-label="Guided tour">
        <small>Step {tour + 1} of {chapters.length}</small><h2>{chapters[tour].title}</h2><p>{chapters[tour].body}</p><p className="gain">{chapters[tour].gain}</p>
        <div><button onClick={() => tourTo(null)}>Close</button>{tour > 0 && <button onClick={() => tourTo(tour - 1)}>Back</button>}<button className="primary" onClick={() => tourTo(tour < chapters.length - 1 ? tour + 1 : null)}>{tour < chapters.length - 1 ? 'Next' : 'Finish'}</button></div>
      </aside>}
    </div>
  )
}

function Credential({ n, label }: { n: number; label?: string }) {
  return <span className={`cred ${credentialState(n)}`}>{label && `${label} `}{days(n)}</span>
}

function ShiftCard({ shift: s, onOffer, onConfirm }: { shift: Shift; onOffer: (id: string) => void; onConfirm: (s: Shift) => void }) {
  return <article className={`shift is-${s.status}`} style={{ viewTransitionName: `shift-${s.id}` }}><strong>{s.facility}</strong><span>{s.role}, {s.city}</span><span>{s.when}, {s.hours}</span>
    {s.locumId && <span className="who">{locumName(s.locumId)}</span>}
    {s.status === 'open' && <button className="primary" onClick={() => onOffer(s.id)}>Find cover</button>}
    {s.status === 'held' && <button className="primary" onClick={() => onConfirm(s)}>Confirm booking</button>}
  </article>
}

function Today({ shifts, unreadChats, expiring, onOffer, onChat, onConfirm, onLocums }: { shifts: Shift[]; unreadChats: Chat[]; expiring: typeof locums; onOffer: (id: string) => void; onChat: (id: string) => void; onConfirm: (s: Shift) => void; onLocums: () => void }) {
  const todo = shifts.filter(s => s.status === 'open' || s.status === 'held')
  return <section className="pane"><h1>Today</h1>
    <div className="today">
      <div><h2>Shifts that need you <small>{todo.length}</small></h2>{todo.map(s => <ShiftCard key={s.id} shift={s} onOffer={onOffer} onConfirm={onConfirm} />)}{!todo.length && <p className="empty">Every shift is covered.</p>}</div>
      <div><h2>Waiting for a reply <small>{unreadChats.length}</small></h2>{unreadChats.map(c => <button key={c.id} className="row" onClick={() => onChat(c.id)}><span className="avatar">{initials(c.name)}</span><span><strong>{c.name}</strong><small>{c.messages.at(-1)!.text}</small></span></button>)}{!unreadChats.length && <p className="empty">All caught up.</p>}</div>
      <div><h2>Credentials to chase <small>{expiring.length}</small></h2>{expiring.map(l => <button key={l.id} className="row" onClick={onLocums}><span className="avatar">{initials(l.name)}</span><span><strong>{l.name}</strong><small>{l.registrationDays <= l.indemnityDays ? `${l.council} registration` : 'Indemnity cover'}</small></span><Credential n={Math.min(l.registrationDays, l.indemnityDays)} /></button>)}</div>
    </div></section>
}

function Inbox({ chats, chatId, open, onOpen, onBack, onPost, onAssign }: { chats: Chat[]; chatId: string; open: boolean; onOpen: (id: string) => void; onBack: () => void; onPost: (id: string, m: Omit<Message, 'at'>) => void; onAssign: (id: string, owner: string) => void }) {
  const [draft, setDraft] = useState('')
  const [note, setNote] = useState(false)
  const [query, setQuery] = useState('')
  const chat = chats.find(c => c.id === chatId) ?? chats[0]
  const locum = locums.find(l => l.id === chat.locumId)
  const issue = privacyIssue(draft)
  const closed = !chat.windowOpen && !note
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [chat.messages.length, chat.id])
  function send(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.trim() || issue?.level === 'block' || closed) return
    onPost(chat.id, { from: note ? 'note' : 'us', text: draft.trim() }); setDraft('')
  }
  return <section className={open ? 'inbox chat-open' : 'inbox'}>
    <div className="chat-list"><h1>Inbox</h1><input type="search" aria-label="Search chats" placeholder="Search chats" value={query} onChange={e => setQuery(e.target.value)} />
      {chats.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).map(c => <button key={c.id} className="row" aria-current={c.id === chat.id ? 'true' : undefined} onClick={() => onOpen(c.id)}><span className="avatar">{initials(c.name)}</span><span><strong>{c.name}</strong><small>{c.messages.at(-1)?.text}</small></span>{c.unread > 0 && <em>{c.unread}</em>}</button>)}</div>
    <div className="thread">
      <header><button className="back" onClick={onBack}>Back</button><div><strong>{chat.name}</strong><small>{chat.about}</small></div>
        <label>Owner <select value={chat.owner} onChange={e => onAssign(chat.id, e.target.value)}>{['Unassigned', 'You', 'Zanele', 'Kagiso'].map(o => <option key={o}>{o}</option>)}</select></label></header>
      <div className="messages" aria-live="polite">{chat.messages.map((m, i) => <p key={i} className={`msg ${m.from}`}>{(m.from === 'auto' || m.from === 'note') && <b>{m.from === 'auto' ? 'Automatic reply' : 'Internal note'}</b>}{m.text}<small>{m.at}</small></p>)}<div ref={end} /></div>
      <form onSubmit={send}>
        {closed ? <p className="notice">More than 24 hours since their last message, so WhatsApp only allows an approved template. <button type="button" onClick={() => onPost(chat.id, { from: 'us', text: 'Hi, this is LocumStaff. Are you available for shifts this week? Reply YES or STOP.' })}>Send the availability template</button></p>
          : issue && <p className={`notice ${issue.level}`} role="alert">{issue.message}</p>}
        <div className="switch small"><button type="button" aria-pressed={!note} onClick={() => setNote(false)}>Reply</button><button type="button" aria-pressed={note} onClick={() => setNote(true)}>Internal note</button></div>
        <div className="composer"><input aria-label={note ? 'Internal note' : 'Message'} placeholder={note ? 'Only your team sees this' : 'Write a message'} value={draft} disabled={closed} onChange={e => setDraft(e.target.value)} /><button className="primary" disabled={closed || !draft.trim() || issue?.level === 'block'}>{note ? 'Save' : 'Send'}</button></div>
      </form>
    </div>
    <aside className="person"><span className="avatar big">{initials(chat.name)}</span><strong>{chat.name}</strong><span>{chat.about}</span>
      {locum ? <dl><dt>{locum.council} registration</dt><dd><Credential n={locum.registrationDays} /></dd><dt>Indemnity cover</dt><dd><Credential n={locum.indemnityDays} /></dd><dt>WhatsApp</dt><dd>{locum.optedIn ? 'Opted in' : 'No opt-in'}</dd></dl> : <p>Practice contact. Shift requests from this chat are logged automatically.</p>}</aside>
  </section>
}

function Offer({ shifts, shift, replies, onPick, onSend, onConfirm }: { shifts: Shift[]; shift: Shift; replies: Record<string, string>; onPick: (id: string) => void; onSend: (s: Shift) => void; onConfirm: (s: Shift) => void }) {
  const rows = locums.map(l => ({ l, why: blockers(l, shift) })).sort((a, b) => a.why.length - b.why.length)
  const matches = rows.filter(r => !r.why.length)
  return <section className="pane"><h1>Offer a shift</h1><div className="offer">
    <div>
      <label>Shift<select value={shift.id} onChange={e => onPick(e.target.value)}>{shifts.map(s => <option key={s.id} value={s.id}>{s.facility}, {s.when}</option>)}</select></label>
      <div className="bubble">{shift.role} shift in {shift.city}, {shift.when.toLowerCase()}, {shift.hours}. Reply YES to take it.</div>
      {shift.status === 'open' && <button className="primary" disabled={!matches.length} onClick={() => onSend(shift)}>Send to {matches.length} {matches.length === 1 ? 'locum' : 'locums'}</button>}
      <div role="status">
        {shift.status === 'offered' && <p className="notice">Offer sent. The first YES holds the shift.</p>}
        {shift.status === 'held' && <div className="held"><p><strong>{locumName(shift.locumId)}</strong> is holding this shift.</p><button className="primary" onClick={() => onConfirm(shift)}>Confirm booking</button></div>}
        {shift.status === 'filled' && <div className="held"><p><strong>Filled.</strong> {locumName(shift.locumId)} is booked.</p></div>}
      </div>
    </div>
    <ul className="match">{rows.map(({ l, why }) => <li key={l.id} className={why.length ? 'no' : ''}><span className="avatar">{initials(l.name)}</span><span><strong>{l.name}</strong><small>{l.role}, {l.city}</small></span><span className="result" key={replies[l.id] ?? ''}>{replies[l.id] ?? (why.length ? why.join(', ') : 'Can take it')}</span></li>)}</ul>
  </div></section>
}
