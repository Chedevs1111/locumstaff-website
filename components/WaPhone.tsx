import { profile } from '@/lib/wa'
import { Mark } from './Logo'
import '@/app/wa.css'

// A phone drawn in LocumStaff colours. It shows the suggested design, not a real WhatsApp account.
export const Avatar = () => <span className="wa-avatar"><Mark size={64} /></span>

export function Phone({ children, label }: { children: React.ReactNode; label?: string }) {
  return <div className="wa-phone" role={label ? 'group' : undefined} aria-label={label}><div className="wa-screen">{children}</div></div>
}

export function ChatHead() {
  return <div className="wa-head"><Avatar /><span><b>{profile.name}</b><small>Business account</small></span></div>
}

export function ProfileView() {
  return <div className="wa-profile">
    <div className="wa-cover"><Avatar /><b>{profile.name}</b><small>Business account</small></div>
    <div className="wa-block wa-about">{profile.about}</div>
    <div className="wa-block">{profile.description.split('\n').map((l, i) => l ? <p key={i}>{l}</p> : null)}</div>
    <dl className="wa-block">{[['Category', profile.category], ['Address', profile.address], ['Website', profile.website.replace('https://', '')]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </div>
}
