import Link from 'next/link'
import { nav, site } from '@/lib/site'
import { Logo, Mark } from './Logo'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-mark" aria-hidden="true"><Mark size={300} /></div>
      <div className="wrap footer-grid">
        <div><Logo /><p>Locum staffing for South African practices and the professionals who cover them.</p></div>
        <nav aria-label="Footer">{nav.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}<Link href="/present/app/">How the app works</Link><Link href="/present/">How the CRM works</Link><Link href="/whatsapp-business/">WhatsApp Business page</Link><Link href="/contact/">Contact</Link></nav>
        <address>
          <a href={site.phoneHref}>{site.phone}</a><span>{site.hours}</span><span>{site.address}</span>
        </address>
      </div>
      <div className="wrap footer-legal">
        <span>© 2026 LocumSTAFF (Pty) Ltd</span>
        <a href={`${site.url}/privacy`}>Privacy</a><a href={`${site.url}/terms`}>Terms</a><a href={`${site.url}/cookies`}>Cookies</a>
      </div>
    </footer>
  )
}
