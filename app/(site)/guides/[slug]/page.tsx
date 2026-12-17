import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { guides } from '@/lib/guides'
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => guides.map(g => ({ slug: g.slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const g = guides.find(x => x.slug === slug)
  return { title: g?.title, description: g?.summary }
}
export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const g = guides.find(x => x.slug === slug)
  if (!g) notFound()
  return <article className="section wrap article"><p><Link href="/guides/">All guides</Link></p><h1>{g.title}</h1><p className="lead">{g.summary}</p>
    {g.sections.map(([h, ps]) => <section key={h}><h2>{h}</h2>{ps.map(p => <p key={p}>{p}</p>)}</section>)}
    {g.source && <p>Source: <a href={g.source[1]}>{g.source[0]}</a></p>}
    <p className="hint">General guidance, not legal advice.</p></article>
}
