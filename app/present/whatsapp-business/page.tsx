import type { Metadata } from 'next'
import { WaDeck } from '@/components/Decks'
import '../deck.css'
export const metadata: Metadata = { title: 'LocumStaff on WhatsApp Business', robots: { index: false } }
export default function Page() { return <WaDeck /> }
