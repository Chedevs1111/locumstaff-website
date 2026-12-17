import type { Metadata } from 'next'
import { CrmDeck } from '@/components/Decks'
import './deck.css'
export const metadata: Metadata = { title: 'How the WhatsApp CRM works', robots: { index: false } }
export default function Page() { return <CrmDeck /> }
