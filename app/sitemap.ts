import type { MetadataRoute } from 'next'
import { guides } from '@/lib/guides'
import { nav, site } from '@/lib/site'
export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...nav.map(([h]) => h), '/contact/', ...guides.map(g => `/guides/${g.slug}/`)].map(p => ({ url: site.host + p }))
}
