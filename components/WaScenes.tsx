import type { CSSProperties } from 'react'
import { profile, starters, steps } from '@/lib/wa'
import { Mark } from './Logo'
import { Avatar, ChatHead, Phone, ProfileView } from './WaPhone'

// Scenes for the WhatsApp Business presentation. Same rule as Scenes.tsx: each animation ends on the normal look.
const at = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

export function BrandScene() {
  return <div className="w-brand">
    <div className="card up" style={at(0.2)}><span className="w-blank" /><strong>+27 •• ••• ••••</strong><small>No name, no photo, no details</small></div>
    <svg className="w-arrow" viewBox="0 0 60 20" fill="none"><path pathLength="1" style={at(1)} d="M2 10h54m-8-8 8 8-8 8" /></svg>
    <div className="card pop" style={at(1.7)}><Avatar /><strong className="big">{profile.name}</strong><small>{profile.about}</small></div>
  </div>
}

export const ProfileScene = () => <div className="w-center up" style={at(0.2)}><Phone><ProfileView /></Phone></div>

export function StartScene() {
  return <div className="w-center"><Phone><ChatHead /><div className="wa-chat"><div className="wa-options">
    {starters.map(([label], i) => <span key={label} className={`wa-option pop ${i ? '' : 'w-pick'}`} style={at(0.5 + i * 0.35)}>{label}</span>)}</div>
    <p className="wa-msg them pop" style={at(3.2)}>{starters[0][0]}</p><p className="wa-msg us pop" style={at(4.2)}>{steps.role.say}</p></div></Phone></div>
}

export function SortScene() {
  return <div className="w-sort">
    <div className="chat">{[['them', 'I need a locum', 0.3], ['us', steps.role.say, 1.1], ['them', 'General practitioner', 2.2], ['us', steps.when.say, 3], ['them', 'Tomorrow', 4.1]].map(([who, t, d]) => <p key={t} className={`${who} pop`} style={at(Number(d))}>{t}</p>)}</div>
    <div className="card"><strong className="big">In the CRM</strong>{[['Tagged “Practice”', 0.9], ['Needs: General practitioner', 2.8], ['When: tomorrow', 4.7], ['With: a coordinator', 5.3]].map(([t, d]) => <span key={t} className="field up" style={at(Number(d))}>{t}</span>)}</div>
  </div>
}

export function YesScene() {
  return <div className="w-center"><Phone><ChatHead /><div className="wa-chat">
    <p className="wa-msg us pop" style={at(0.4)}>{steps.offer.say}</p>
    <div className="wa-options"><span className="wa-option up w-pick" style={at(0.9)}>Yes</span><span className="wa-option up" style={at(1.1)}>No</span></div>
    <p className="wa-msg them pop" style={at(3.2)}>Yes</p><p className="wa-msg us pop" style={at(4.1)}>{steps.held.say}</p>
  </div></Phone></div>
}

export function LinkScene() {
  return <div className="w-link"><span className="w-wire"><i style={at(1.4)} /></span>
    {[['Locum or practice', 'Sends a message'], ['WhatsApp, by Meta', 'Delivers it to the CRM'], ['LocumStaff CRM', 'Sorts it and updates the shift'], ['Coordinator', 'Decides and replies']].map(([t, d], i) =>
      <div key={t} className="card up" style={at(0.2 + i * 0.2)}>{i === 2 ? <Mark size={44} animate /> : <span className="face">{i + 1}</span>}<strong>{t}</strong><small>{d}</small></div>)}
  </div>
}

export function CostScene() {
  return <div className="list">{[['Replies to people who write to you', 'First 1,000 each month are free for each number'], ['Offers you send first', 'Charged by Meta for each delivered message'], ['People who reply STOP', 'No more offers to pay for']].map(([t, d], i) =>
    <div key={t} className="card up" style={at(0.2 + i * 0.6)}><strong className="big">{t}</strong><span>{d}</span></div>)}</div>
}
