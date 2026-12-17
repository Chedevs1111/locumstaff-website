import type { Metadata } from 'next'
import { Deck } from '@/components/Deck'
import './deck.css'
export const metadata: Metadata = { title: 'WhatsApp CRM presentation', robots: { index: false } }
export default function Page() { return <Deck /> }
