import type { Metadata } from 'next'
import Link from 'next/link'
import { ChatPreview } from '@/components/ChatPreview'
import { chapters } from '@/lib/tour'
export const metadata: Metadata = { title: 'WhatsApp CRM for locum staffing', description: 'A shared WhatsApp inbox that matches shifts to verified locums, holds the first YES and tracks credentials before they expire.' }

const compare = [
  ['Pipeline', 'Generic sales deals', 'Shifts: open, offered, held, filled'],
  ['Who gets a broadcast', 'Anyone with the chosen tags', 'Only locums who match and whose credentials are current'],
  ['Replies', 'Read and sorted by a person', 'The first YES holds the shift and the rest are told'],
  ['Contact record', 'Tags and custom fields', 'Council registration and indemnity dates beside the chat'],
  ['Privacy', 'General access controls', 'Adds a stop on ID numbers and a warning on patient wording'],
]

export default function WhatsAppPage() {
  return <>
    <section className="page-head"><div className="wrap split">
      <div><h1>Fill shifts where your locums already reply</h1><p>A team inbox for WhatsApp, built around shifts and credentials. Offer, hold and confirm cover from one screen.</p>
        <div className="actions"><Link className="btn btn-gold" href="/crm/#tour">Take the guided tour</Link><Link className="btn btn-outline" href="/present/">Watch how it works</Link></div></div>
      <div style={{ color: 'var(--ink)' }}><ChatPreview /></div>
    </div></section>
    <div className="wrap">{chapters.map(c => <section className="chapter" key={c.view}>
      <div><h2>{c.title}</h2><p>{c.body}</p><p><strong>{c.gain}</strong></p><Link href={`/crm/#${c.view}`}>Try this screen</Link></div>
      <figure className="shot"><img src={`/crm/${c.view}.webp`} alt={`CRM screen: ${c.title}`} loading="lazy" width={1440} height={900} /></figure>
    </section>)}</div>
    <section className="section wrap"><h2>The page your locums and practices will see</h2><p>A suggested WhatsApp Business profile, a chat menu you can try, and how both link to this CRM.</p><Link className="btn btn-dark" href="/whatsapp-business/">See the WhatsApp Business page</Link></section>
    <section className="section wrap"><h2>What we changed for healthcare staffing</h2><div className="table-scroll"><table><thead><tr><th>Area</th><th>wacrm, the open-source base</th><th>LocumStaff CRM</th></tr></thead><tbody>{compare.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div></section>
  </>
}
