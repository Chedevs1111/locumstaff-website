import type { Metadata } from 'next'
import { Crm } from '@/components/Crm'
import './crm.css'
export const metadata: Metadata = { title: 'WhatsApp CRM demo', robots: { index: false } }
export default function Page() { return <Crm /> }
