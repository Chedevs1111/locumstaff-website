import type { Metadata } from 'next'
import { Mona_Sans } from 'next/font/google'
import './globals.css'
import { site } from '@/lib/site'

const mona = Mona_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-mona', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.host),
  title: { default: 'LocumStaff | Verified locums for South African practices', template: '%s | LocumStaff' },
  description: 'Post a shift and fill it with a verified locum. Staffing for GP, dental, pharmacy and nursing practices, hospitals and clinics across South Africa.',
  openGraph: { siteName: 'LocumStaff', locale: 'en_ZA', type: 'website', images: ['/brand/social.png'] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-ZA" className={mona.variable}><body>{children}</body></html>
}
