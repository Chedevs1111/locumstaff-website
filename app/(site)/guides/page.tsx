import type { Metadata } from 'next'
import Link from 'next/link'
import { guides } from '@/lib/guides'
export const metadata: Metadata = { title: 'Guides for practices and locums', description: 'Short, practical guides on checking registration, protecting patient privacy and running a good first shift.' }
export default function Guides() {
  return <section className="section wrap"><h1>Guides</h1><ul className="guide-list">{guides.map(g => <li key={g.slug}><Link href={`/guides/${g.slug}/`}><strong>{g.title}</strong><span>{g.summary}</span><small>For {g.audience.toLowerCase()}</small></Link></li>)}</ul></section>
}
