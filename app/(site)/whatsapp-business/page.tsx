import type { Metadata } from 'next'
import Link from 'next/link'
import { CopyField } from '@/components/CopyField'
import { WaDemo } from '@/components/WaDemo'
import { Phone, ProfileView } from '@/components/WaPhone'
import { profile, starters, steps } from '@/lib/wa'
export const metadata: Metadata = { title: 'WhatsApp Business page', description: 'A suggested WhatsApp Business profile and chat menu for LocumStaff, and how they link to the CRM.', robots: { index: false } }

const fields: [string, string, string][] = [
  ['Display name', profile.name, 'Meta reviews this name'],
  ['About', profile.about, `${profile.about.length} of 139 characters`],
  ['Description', profile.description, `${profile.description.length} of 512 characters`],
  ['Category', profile.category, 'Choose this from Meta’s list. “Medical and Health” could make you look like a clinic'],
  ['Address', profile.address, 'From your current website'],
  ['Website', profile.website, 'WhatsApp allows two links'],
]
const features = [
  ['Shift offers with Yes and No', 'The first Yes holds the shift. The others are told it’s taken.', 'In the CRM', 'Approval of the offer message by Meta'],
  ['One inbox for the team', 'Every chat has an owner, so nobody answers twice.', 'In the CRM', 'Your number connected'],
  ['STOP', 'Replying STOP ends shift offers for that person.', 'In the CRM', 'Nothing more'],
  ['Four starter buttons', 'New visitors choose what they need instead of typing.', 'In WhatsApp', 'Add them in Meta’s WhatsApp Manager'],
  ['Menu, tags and assignment', 'Answers sort the chat and give it to a coordinator.', 'In the CRM', 'Set up under Automations, no coding'],
  ['After-hours reply', 'Says when you open and gives the number for urgent shifts.', 'In the CRM', 'Set up under Automations, no coding'],
  ['Chat button and QR code', 'Opens the chat from your website, emails and posters.', 'In WhatsApp', 'Your new number'],
  ['Shift created from the chat', 'The practice’s answers fill in a draft shift for a coordinator to check.', 'Not built yet', 'Development'],
  ['Reminder the day before', 'Asks the booked locum to confirm they’re still coming.', 'Not built yet', 'Development and a second approved message'],
]
const link = [
  ['Get a separate number', 'Use one that isn’t active on WhatsApp. The CRM can’t share a number with the WhatsApp Business phone app.'],
  ['Verify the business with Meta', 'Create a Meta business account, add the number and submit your company documents.'],
  ['Put the CRM online', 'It needs its own database and web address before Meta can send it messages.'],
  ['Connect the two', 'Enter the number’s details in the CRM under Settings, WhatsApp. Then give Meta the CRM’s webhook address.'],
  ['Add the look and the menu', 'Paste the wording from this page, upload the logo, add the buttons and submit the shift offer message.'],
  ['Test with two staff phones', 'Check an offer, both replies, STOP and an after-hours message before you invite locums.'],
]
const shots = [
  ['profile', 'The business profile', 'Who you are, when you’re open and how to stop messages.'],
  ['start', 'A new chat', 'Four buttons help people say what they need.'],
  ['practice', 'A practice needs cover', 'Two taps give your team the town and the day.'],
  ['offer', 'A locum says yes', 'The shift is held while you check with the practice.'],
]

export default function WhatsAppBusinessPage() {
  return <>
    <section className="page-head"><div className="wrap split">
      <div><h1>LocumStaff on WhatsApp Business</h1><p>A suggested profile, a chat menu that sorts each request, and a link to your CRM. This is a design preview: the number isn’t live yet.</p>
        <div className="actions"><Link className="btn btn-gold" href="/present/whatsapp-business/">Watch the presentation</Link><a className="btn btn-outline" href="#try">Try the chat</a></div></div>
      <div className="w-center"><Phone label="The suggested business profile"><ProfileView /></Phone></div>
    </div></section>

    <section className="section wrap" id="try"><div className="intro"><h2>Try the chat</h2><p>Tap the buttons as a practice or a locum would. The panel shows what reaches your team. Nothing is sent to WhatsApp.</p></div><WaDemo /></section>

    <section className="wa-band"><div className="section wrap"><h2>Screenshots</h2><div className="wa-shots">{shots.map(([id, t, d]) => <figure key={id}><img src={`/wa/${id}.webp`} alt={`Preview: ${t}`} width={672} height={1286} loading="lazy" /><figcaption><strong>{t}</strong>{d}</figcaption></figure>)}</div></div></section>

    <section className="section wrap"><h2>The new look, ready to paste</h2>
      <div className="wa-field"><div><h3>Profile photo</h3><small>WhatsApp crops it to a circle</small></div><p><img src="/wa/avatar.png" alt="The LocumStaff stethoscope on deep green" width={120} height={120} style={{ borderRadius: '50%' }} /></p><a className="btn btn-dark btn-small" href="/wa/avatar.png" download="locumstaff-whatsapp.png">Download</a></div>
      {fields.map(([l, v, n]) => <CopyField key={l} label={l} value={v} note={n} />)}
      <CopyField label="Starter buttons" value={starters.map(([l]) => l).join('\n')} note="Four is the most WhatsApp allows" />
      <CopyField label="After-hours reply" value={steps.person.say.replace('A coordinator will reply here. We’re open', 'Thanks for your message. We’re closed now and open')} note="Sent by the CRM outside office hours" />
      <p className="hint">The blue tick is separate. You can apply once the business is verified, the name is approved and the number has been registered for 30 days. Meta decides.</p>
    </section>

    <section className="section wrap" style={{ paddingTop: 0 }}><h2>Features to add</h2><div className="table-scroll"><table><thead><tr><th>Feature</th><th>What it does</th><th>Where it runs</th><th>What it still needs</th></tr></thead><tbody>{features.map(([a, ...r]) => <tr key={a}><th scope="row">{a}</th>{r.map(x => <td key={x}>{x}</td>)}</tr>)}</tbody></table></div></section>

    <section className="wa-band"><div className="section wrap"><h2>How to link it to the CRM</h2><ol className="wa-steps">{link.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      <h3>What Meta charges</h3><p>Replies to someone who wrote to you in the last 24 hours: the first 1,000 a month are free for each number. Shift offers you send first are charged for each delivered message. See <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing">Meta’s current prices</a>.</p>
      <div className="actions"><Link className="btn btn-dark" href="/crm/">Open the CRM demo</Link></div></div></section>
  </>
}
