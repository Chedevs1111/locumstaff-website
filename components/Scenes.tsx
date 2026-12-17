import type { CSSProperties } from 'react'
import { Mark } from './Logo'

// Small animated scenes for the presentations. People and practices are fictional.
// Every animation starts from a hidden state and ends on the element's normal look,
// so the finished scene still shows when motion is turned off.
const at = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties
const Tick = ({ d }: { d: number }) => <svg className="tick" style={at(d)} viewBox="0 0 20 20"><path pathLength="1" d="M4 10.5l4 4 8-9" /></svg>
const Face = ({ children }: { children: string }) => <span className="face">{children}</span>

/* How the app works */

export function GapScene() {
  return <div className="s-gap">
    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => <div key={d}><b>{d}</b>{[0, 1, 2].map(r => i === 3 && r === 1
      ? <span key={r} className="hole" style={at(1.3)}>Open</span>
      : <span key={r} className="up" style={at(0.2 + i * 0.07 + r * 0.1)} />)}</div>)}
    <div className="card pop s-gap-note" style={at(2)}><strong>GP needed</strong><span>Thursday, 08:00 to 17:00</span></div>
  </div>
}

export function PostScene() {
  return <div className="card s-post">
    <strong className="big">Post a shift</strong>
    {[['Role', 'General practitioner'], ['Date', 'Thursday, 08:00 to 17:00'], ['Place', 'Centurion, Gauteng'], ['Rate', 'Set by the practice']].map(([l, v], i) =>
      <div key={l} className="field up" style={at(0.2 + i * 0.1)}><small>{l}</small><span className="type" style={at(0.8 + i * 0.8)}>{v}</span></div>)}
    <span className="go press" style={at(4.3)}>Post shift</span>
    <span className="note pop" style={at(4.9)}>Posted. Matching locums can see it now.</span>
  </div>
}

export function MatchScene() {
  const people: [string, string, string, string?][] = [['NK', 'Dr Naledi Khumalo', 'GP, Centurion'], ['PV', 'Dr Pieter Venter', 'GP, Pretoria'], ['SD', 'Dr Sipho Dlamini', 'GP, Sandton', 'Registration expired']]
  return <div className="list">{people.map(([f, n, a, why], i) =>
    <div key={f} className={`card person-row up ${why ? 'out' : ''}`} style={at(0.2 + i * 0.2)}>
      <Face>{f}</Face><span><strong>{n}</strong><small>{a}</small></span>
      {why ? <em className="pop" style={at(3.4)}>{why}</em> : <span className="ticks">{['Identity', 'Registration', 'Documents'].map((c, k) => <span key={c}><Tick d={1 + i * 0.9 + k * 0.35} />{c}</span>)}</span>}
    </div>)}</div>
}

export function ApplyScene() {
  return <div className="handset">
    <div className="alert card drop" style={at(0.7)}><Mark size={30} /><span><strong>New shift near you</strong><small>GP in Centurion, Thursday</small></span></div>
    <div className="card up" style={at(1.5)}><strong className="big">GP, Centurion</strong><span>Thursday, 08:00 to 17:00</span><span>Rate shown up front</span>
      <span className="go press swap" style={at(3)}><i>Apply</i><b>Applied</b></span></div>
    <span className="note up" style={at(4)}>Your profile is with the practice.</span>
    <span className="tap" style={at(2.3)} />
  </div>
}

export function ConfirmScene() {
  return <div className="s-confirm">
    <div className="card up" style={at(0.2)}><Face>IF</Face><strong>Irene Family Practice</strong><small>Agreement signed</small><Tick d={1.2} /></div>
    <div className="seal"><Mark size={170} animate /></div>
    <div className="card up" style={at(0.4)}><Face>NK</Face><strong>Dr Naledi Khumalo</strong><small>Agreement signed</small><Tick d={1.7} /></div>
    <span className="booked pop" style={at(2.4)}>Thursday is booked</span>
  </div>
}

export function PaperScene() {
  return <div className="s-paper"><span className="line" style={at(0.6)} />{[['Timesheet', 'Approved by the practice'], ['Invoice', 'Created from the timesheet'], ['Records', 'Approvals and checks stay on file']].map(([t, d], i) =>
    <div key={t} className="card up" style={at(0.4 + i * 0.9)}><Tick d={1 + i * 0.9} /><strong className="big">{t}</strong><span>{d}</span></div>)}</div>
}

/* How the WhatsApp CRM works */

export function InboxScene() {
  return <div className="card s-inbox">
    <div>{[['IF', 'Irene Family Practice', 'Our doctor is off sick…'], ['NK', 'Dr Naledi Khumalo', 'I’m free Wednesday…'], ['AP', 'Dr Aisha Patel', 'Thanks, will do.']].map(([f, n, m], i) =>
      <div key={f} className={`person-row up ${i ? '' : 'active'}`} style={at(0.2 + i * 0.15)}><Face>{f}</Face><span><strong>{n}</strong><small>{m}</small></span></div>)}</div>
    <div className="chat">
      <span className="owner pop" style={at(2.6)}>Zanele is replying</span>
      <p className="them pop" style={at(0.9)}>Our doctor is off sick tomorrow. Can you find a GP?</p>
      <span className="typing" style={at(2)}><i /><i /><i /></span>
      <p className="us pop" style={at(3.8)}>Yes. Offering it to GPs near you now.</p>
    </div>
  </div>
}

export function OfferScene() {
  const rows: [string, string, string, boolean][] = [['NK', 'Dr Naledi Khumalo', 'Can take it', true], ['PV', 'Dr Pieter Venter', 'Can take it', true], ['SD', 'Dr Sipho Dlamini', 'Registration expired', false], ['LM', 'Sr Lerato Mokoena', 'Different profession', false], ['TM', 'Dr Thabo Molefe', 'No WhatsApp opt-in', false]]
  return <div className="list scan">
    {rows.map(([f, n, why, ok], i) => <div key={f} className={`card person-row up ${ok ? '' : 'out late'}`} style={at(0.15 + i * 0.1)}><Face>{f}</Face><strong>{n}</strong>{ok ? <span className="ok pop" style={at(1.3 + i * 0.35)}><Tick d={1.3 + i * 0.35} />{why}</span> : <em className="pop" style={at(1.3 + i * 0.35)}>{why}</em>}</div>)}
    <span className="beam" style={at(1)} />
    <span className="go press" style={at(3.7)}>Send WhatsApp offer to 2 locums</span>
  </div>
}

export function RaceScene() {
  const offer = 'GP shift in Centurion: Thursday, 08:00 to 17:00. Can you take it?'
  return <div className="s-race">
    <div className="handset"><b>Dr Khumalo</b><p className="us pop" style={at(0.4)}>{offer}</p><p className="them pop" style={at(1.9)}>Yes</p><p className="us pop" style={at(2.9)}>Thank you. We’re holding this shift for you.</p></div>
    <div className="lock"><Mark size={110} animate /><span className="booked pop" style={at(2.5)}>Held once</span></div>
    <div className="handset"><b>Dr Venter</b><p className="us pop" style={at(0.4)}>{offer}</p><p className="them pop" style={at(2.2)}>Yes</p><p className="us pop" style={at(3.5)}>Thank you. That shift has just been taken.</p></div>
  </div>
}

export function BoardScene() {
  return <div className="s-board">{['Looking for cover', 'Confirm now', 'Filled'].map((c, i) => <div key={c}><b>{c}</b>{i !== 1 && <div className="card up" style={at(0.2 + i * 0.1)}><strong>{i ? 'Hatfield Medical' : 'Harbour Pharmacy'}</strong><span>{i ? 'GP, Pretoria' : 'Pharmacist, Durban'}</span></div>}</div>)}
    <div className="card mover"><strong>Irene Family Practice</strong><span>GP, Centurion</span><em><i>Offers sent</i><i>Dr Khumalo said yes</i><i>Dr Khumalo is booked</i></em></div>
  </div>
}

export function PrivateScene() {
  return <div className="s-private">
    <div className="card up" style={at(0.2)}><small>Before you confirm</small><strong className="big">GP shift in Centurion</strong><span className="hidden-line" /><span className="hidden-line short" /></div>
    <span className="go press" style={at(1.5)}>Confirm Dr Khumalo</span>
    <div className="card up" style={at(2.3)}><small>After you confirm</small><strong className="big clear" style={at(2.7)}>Irene Family Practice</strong><span className="clear" style={at(3)}>12 Example Street. Parking at the back.</span><span className="clear" style={at(3.3)}>Ask for reception.</span></div>
  </div>
}

export function ExpiryScene() {
  return <div className="list">{([['NK', 'Dr Naledi Khumalo', 214, ''], ['JB', 'Sr Johan Botha', 25, 'soon'], ['AP', 'Dr Aisha Patel', 18, 'soon'], ['SD', 'Dr Sipho Dlamini', 0, 'gone']] as const).map(([f, n, days, state], i) =>
    <div key={f} className="card person-row up" style={at(0.2 + i * 0.15)}><Face>{f}</Face><span className="wide"><strong>{n}</strong><span className={`meter ${state}`}><i style={{ ...at(0.8 + i * 0.25), width: `${Math.max(3, Math.min(100, days / 2.2))}%` }} /></span></span><em className={`pop ${state || 'fine'}`} style={at(1.5 + i * 0.25)}>{days ? `${days} days left` : 'Expired: no offers'}</em></div>)}</div>
}

export function GuardScene() {
  return <div className="list s-guard">
    <div className="card up" style={at(0.2)}><small>A coordinator types an ID number</small><div className="field shake" style={at(2.1)}><span className="type" style={at(0.8)}>My ID is 800101 •••• •••</span></div><em className="pop" style={at(2.3)}>Not sent</em></div>
    <div className="card up" style={at(0.5)}><small>A locum replies STOP</small><p className="them pop" style={at(3)}>STOP</p><span className="ok pop" style={at(3.7)}><Tick d={3.8} />No more shift offers</span></div>
    <div className="card up" style={at(0.8)}><small>WhatsApp can’t deliver a confirmation</small><span className="ok pop" style={at(4.6)}><Tick d={4.7} />Booking kept, and you’re asked to phone</span></div>
  </div>
}
