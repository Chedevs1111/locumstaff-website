import type { Metadata } from 'next'
import Link from 'next/link'
import { RevealImage } from '@/components/Reveal'
import { VideoBand } from '@/components/VideoBand'
import { site, steps } from '@/lib/site'
export const metadata: Metadata = { title: 'Find a verified locum', description: 'Post a shift and choose from verified GPs, nurses, pharmacists and dentists. See what we check before a locum can be booked.' }

const checks = [['Identity', 'The person matches the document they uploaded.'], ['Registration', 'Their council registration is active and covers the work.'], ['Documents', 'Supporting documents are reviewed before a first booking.'], ['Expiry dates', 'Credentials that are about to lapse are flagged before they affect a shift.']]

export default function Practices() {
  return <>
    <section className="page-head"><div className="wrap split">
      <div><h1>Cover for your practice, without the phone calls</h1><p>Post a shift once. We show you registered professionals who fit it, and you choose.</p>
        <div className="actions"><a className="btn btn-gold" href={site.register}>Register your practice</a><Link className="btn btn-outline" href="/groups/">Staffing several sites?</Link></div></div>
      <RevealImage src="/img/hospital.webp" alt="A doctor in a white coat seated in his consulting room" />
    </div></section>
    <section className="section wrap"><h2>From open shift to confirmed</h2><ol className="steps steps-wide">{steps.practices.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ol></section>
    <VideoBand name="stethoscope"><h2>What we check</h2><dl className="checks">{checks.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></VideoBand>
    <section className="section wrap narrow"><h2>After the shift</h2><p>Approve the timesheet and it becomes an invoice, with a clean export for your bookkeeper. Every approval and credential check stays on record.</p><p><Link href="/guides/first-shift-handover/">Read the first-shift handover checklist</Link></p></section>
  </>
}
