import type { Metadata } from 'next'
import { EnquiryForm } from '@/components/EnquiryForm'
export const metadata: Metadata = { title: 'Staffing for provider groups', description: 'Need several locums in one or more cities? Tell us what you need and we will source, check and schedule them.' }
const flow = [['Tell us what you need', 'How many locums, where, which professions and your budget.'], ['Get a quote', 'We send a tailored quote within one business day.'], ['We source and schedule', 'Our team finds verified locums and builds the roster.'], ['Meet your team', 'You get a profile of every locum before they arrive.']]
export default function Groups() {
  return <section className="section wrap split split-top">
    <div><h1>Several sites, one request</h1><p className="lead">We handle sourcing, checks and scheduling for hospital groups and multi-site practices. You don’t need an account.</p>
      <ol className="steps">{flow.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ol></div>
    <EnquiryForm kind="group" />
  </section>
}
