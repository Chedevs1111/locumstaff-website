import Link from 'next/link'
import { ChatPreview } from '@/components/ChatPreview'
import { FlipCards } from '@/components/FlipCards'
import { HeroFilm } from '@/components/HeroFilm'
import { HowItWorks } from '@/components/HowItWorks'
import { OfficeMap } from '@/components/OfficeMap'
import { Roster } from '@/components/Roster'
import { Stories } from '@/components/Stories'
import { site } from '@/lib/site'

const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'LocumSTAFF (Pty) Ltd', url: site.url, telephone: '+27800014779', address: { '@type': 'PostalAddress', streetAddress: '29 Sotogrande Street, Silver Lakes', addressLocality: 'Pretoria', postalCode: '0081', addressCountry: 'ZA' }, areaServed: 'South Africa' }

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <HeroFilm>
        <h1>Open shifts, filled by verified locums</h1>
        <p>LocumStaff connects South African practices with checked health professionals, in all nine provinces.</p>
        <div className="actions">
          <Link className="btn btn-gold" href="/practices/">Find a locum</Link>
          <Link className="btn btn-outline" href="/locums/">Find shifts</Link>
        </div>
      </HeroFilm>

      <section className="week"><div className="wrap">
        <div className="intro"><h2>Watch a week fill up</h2><p>Each gap goes to someone registered for the work.</p></div>
        <Roster />
      </div></section>

      <section className="section wrap"><HowItWorks /></section>

      <section className="section wrap">
        <div className="intro"><h2>See it in motion</h2><p>Two short presentations. Press play or use the arrow keys.</p></div>
        <Stories />
      </section>

      <section className="section wrap">
        <div className="intro"><h2>Who we staff</h2><p>Turn a card over to see what to have ready.</p></div>
        <FlipCards />
      </section>

      <section className="photo-band">
        <img src="/img/hero.webp" alt="A surgeon in blue scrubs standing in an operating theatre" loading="lazy" />
        <div className="wrap video-copy">
          <h2>Checked before they reach your front desk</h2>
          <p>We review identity, council registration and documents before a locum can take a booking, and we track expiry dates after that.</p>
          <Link className="btn btn-gold" href="/practices/">See what we check</Link>
        </div>
      </section>

      <section className="section wrap split">
        <div>
          <h2>Cover a shift from one WhatsApp message</h2>
          <p>Our coordinators offer a shift only to locums who match it and whose registration is current. The first YES holds it, and everyone else is told straight away.</p>
          <Link className="btn btn-dark" href="/whatsapp/">See the WhatsApp CRM</Link>
        </div>
        <ChatPreview />
      </section>

      <section className="app-band">
        <div className="wrap split">
          <div className="phone"><img src="/img/app-welcome.webp" alt="The LocumStaff app welcome screen" loading="lazy" /></div>
          <div>
            <h2>Your shifts, on your phone</h2>
            <p>Browse shifts by specialty, place and rate. Apply with one tap, get booking alerts, and reuse the documents you have already uploaded.</p>
            <div className="actions"><a className="btn btn-dark" href={site.ios}>App Store</a><a className="btn btn-dark" href={site.android}>Google Play</a></div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="intro"><h2>Find us in Pretoria</h2><p>We place locums countrywide from our Silver Lakes office.</p></div>
        <OfficeMap />
      </section>
    </>
  )
}
