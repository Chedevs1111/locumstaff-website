import type { Metadata } from 'next'
import { EnquiryForm } from '@/components/EnquiryForm'
import { OfficeMap } from '@/components/OfficeMap'
import { site } from '@/lib/site'
export const metadata: Metadata = { title: 'Contact us', description: 'Call LocumStaff on 0800 014 779 or send a message to general enquiries, support, sales or legal.' }
export default function Contact() {
  return <><section className="section wrap split split-top">
    <div><h1>Talk to us</h1><p className="lead"><a href={site.phoneHref}>{site.phone}</a></p><p>{site.hours}</p><p>{site.address}</p><p>Already registered? <a href={site.login}>Log in</a> to open a support ticket about a shift or payment.</p></div>
    <EnquiryForm kind="contact" />
  </section>
  <section className="wrap map-section"><h2>Where to find us</h2><OfficeMap /></section></>
}
