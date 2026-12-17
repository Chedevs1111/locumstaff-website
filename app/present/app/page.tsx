import type { Metadata } from 'next'
import { AppDeck } from '@/components/Decks'
import '../deck.css'
export const metadata: Metadata = { title: 'How LocumStaff works', robots: { index: false } }
export default function Page() { return <AppDeck /> }
