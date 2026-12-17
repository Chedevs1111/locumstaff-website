'use client'
import { useState } from 'react'

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT

export function EnquiryForm({ kind }: { kind: 'contact' | 'group' }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'preview'>('idle')
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!endpoint) return setState('preview')
    const form = e.currentTarget
    setState('sending')
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, ...Object.fromEntries(new FormData(form)) }) })
      if (!r.ok) throw new Error(String(r.status))
      form.reset()
      setState('sent')
    } catch { setState('failed') }
  }
  return (
    <form className="form" onSubmit={submit}>
      {kind === 'group' && <label>Practice or organisation<input name="organisation" required autoComplete="organization" /></label>}
      {kind === 'contact' && <label>Who do you need?<select name="department"><option>General enquiries</option><option>Technical support</option><option>Sales and partnerships</option><option>Legal and privacy</option></select></label>}
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
      <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
      {kind === 'group' && <div className="form-row">
        <label>Profession<select name="profession"><option>General practitioner</option><option>Nurse</option><option>Pharmacist</option><option>Dentist</option><option>Other</option></select></label>
        <label>City<input name="city" required /></label>
        <label>How many locums?<input name="count" type="number" min="1" defaultValue="1" required /></label>
        <label>For how many days?<input name="days" type="number" min="1" defaultValue="1" required /></label>
      </div>}
      <label>{kind === 'group' ? 'Other cities, dates or notes (optional)' : 'How can we help?'}<textarea name="message" rows={4} required={kind === 'contact'} /></label>
      <p className="hint">Please leave out patient details. We only use yours to reply to you.</p>
      <button className="btn btn-dark" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : kind === 'group' ? 'Request a quote' : 'Send message'}</button>
      <p role="status" className="form-status">
        {state === 'sent' && 'Sent. We will reply to the email address you gave.'}
        {state === 'failed' && 'That did not send. Try again, or call 0800 014 779.'}
        {state === 'preview' && 'This is a preview build, so nothing was sent. Set NEXT_PUBLIC_FORM_ENDPOINT to connect the form.'}
      </p>
    </form>
  )
}
