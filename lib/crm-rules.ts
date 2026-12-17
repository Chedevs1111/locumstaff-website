export type Locum = {
  id: string; name: string; role: string; city: string; province: string
  council: 'HPCSA' | 'SANC' | 'SAPC'
  registrationDays: number // days until the council registration expires
  indemnityDays: number // days until professional indemnity expires
  optedIn: boolean
}

export type Shift = {
  id: string; facility: string; role: string; city: string; province: string
  when: string; hours: string
  status: 'open' | 'offered' | 'held' | 'filled'
  locumId?: string
}

/** Reasons a locum may not be offered a shift. An empty list means they can be. */
export function blockers(l: Locum, s: Shift): string[] {
  const out: string[] = []
  if (l.role !== s.role) out.push('Different profession')
  if (l.province !== s.province) out.push('Outside the province')
  if (l.registrationDays <= 0) out.push(`${l.council} registration expired`)
  if (l.indemnityDays <= 0) out.push('Indemnity cover expired')
  if (!l.optedIn) out.push('No WhatsApp opt-in')
  return out
}

/** The first YES holds the shift. Every later YES is told it has been taken. */
export function claim(shift: Shift, locumId: string): { shift: Shift; won: boolean } {
  if (shift.status !== 'offered') return { shift, won: false }
  return { shift: { ...shift, status: 'held', locumId }, won: true }
}

export type PrivacyIssue = { level: 'block' | 'warn'; message: string }

/** Stops ID numbers and flags likely patient details before a message is sent. */
export function privacyIssue(text: string): PrivacyIssue | null {
  if (/(?<!\d)(?:\d[ -]?){12}\d(?!\d)/.test(text))
    return { level: 'block', message: 'This looks like an ID number. Ask for it through the secure portal instead.' }
  if (/\b(patients?|diagnos\w*|hiv|prescri\w*|medical record)\b/i.test(text))
    return { level: 'warn', message: 'This may mention a patient. Keep clinical details out of WhatsApp.' }
  return null
}

export function credentialState(days: number): 'expired' | 'soon' | 'valid' {
  return days <= 0 ? 'expired' : days <= 30 ? 'soon' : 'valid'
}
