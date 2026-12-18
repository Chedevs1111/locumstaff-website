import type { Metadata } from 'next'
import { FlipCards } from '@/components/FlipCards'
import { RevealImage } from '@/components/Reveal'
import { site, steps } from '@/lib/site'
export const metadata: Metadata = { title: 'Find GP locum shifts', description: 'Find locum and permanent GP work in South Africa. Upload your registration once and apply for shifts with one tap.' }

export default function Locums() {
  return <>
    <section className="page-head"><div className="wrap split">
      <div><h1>GP shifts that suit you</h1><p>Choose by place and rate. Upload your documents once and use them for every booking.</p>
        <div className="actions"><a className="btn btn-gold" href={site.register}>Register as a locum GP</a><a className="btn btn-outline" href="#app">Get the app</a></div></div>
      <RevealImage src="/img/doctor-outdoors.webp" alt="A smiling doctor holding a stethoscope outside a clinic" />
    </div></section>
    <section className="section wrap"><h2>Your first shift</h2><ol className="steps steps-wide">{steps.locums.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ol></section>
    <section className="section wrap"><div className="intro"><h2>What to have ready</h2><p>Turn each card over for the details.</p></div><FlipCards who="locums" /></section>
    <section className="app-band" id="app"><div className="wrap split">
      <div className="phone"><img src="/img/app-welcome.webp" alt="The LocumStaff app welcome screen" loading="lazy" /></div>
      <div><h2>Never miss a shift nearby</h2><p>Turn on alerts for new shifts and booking confirmations.</p><div className="actions"><a className="btn btn-dark" href={site.ios}>App Store</a><a className="btn btn-dark" href={site.android}>Google Play</a></div></div>
    </div></section>
  </>
}
