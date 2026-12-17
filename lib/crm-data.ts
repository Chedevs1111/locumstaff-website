import type { Locum, Shift } from './crm-rules'

// Fictional people and facilities, for the demo only.
export const locums: Locum[] = [
  { id: 'l1', name: 'Dr Naledi Khumalo', role: 'GP', city: 'Centurion', province: 'Gauteng', council: 'HPCSA', registrationDays: 214, indemnityDays: 180, optedIn: true },
  { id: 'l2', name: 'Dr Pieter Venter', role: 'GP', city: 'Pretoria', province: 'Gauteng', council: 'HPCSA', registrationDays: 120, indemnityDays: 96, optedIn: true },
  { id: 'l3', name: 'Dr Aisha Patel', role: 'GP', city: 'Midrand', province: 'Gauteng', council: 'HPCSA', registrationDays: 18, indemnityDays: 200, optedIn: true },
  { id: 'l4', name: 'Dr Sipho Dlamini', role: 'GP', city: 'Sandton', province: 'Gauteng', council: 'HPCSA', registrationDays: -6, indemnityDays: 41, optedIn: true },
  { id: 'l5', name: 'Sr Lerato Mokoena', role: 'Nurse', city: 'Soweto', province: 'Gauteng', council: 'SANC', registrationDays: 88, indemnityDays: 88, optedIn: true },
  { id: 'l6', name: 'Sr Johan Botha', role: 'Nurse', city: 'Cape Town', province: 'Western Cape', council: 'SANC', registrationDays: 140, indemnityDays: 25, optedIn: true },
  { id: 'l7', name: 'Priya Naidoo', role: 'Pharmacist', city: 'Durban', province: 'KwaZulu-Natal', council: 'SAPC', registrationDays: 260, indemnityDays: 230, optedIn: true },
  { id: 'l8', name: 'Dr Thabo Molefe', role: 'GP', city: 'Pretoria', province: 'Gauteng', council: 'HPCSA', registrationDays: 300, indemnityDays: 150, optedIn: false },
]

export const shifts: Shift[] = [
  { id: 's1', facility: 'Irene Family Practice', role: 'GP', city: 'Centurion', province: 'Gauteng', when: 'Tomorrow', hours: '08:00–17:00', status: 'open' },
  { id: 's2', facility: 'Harbour Pharmacy', role: 'Pharmacist', city: 'Durban', province: 'KwaZulu-Natal', when: 'Saturday', hours: '09:00–14:00', status: 'open' },
  { id: 's3', facility: 'Vilakazi Day Clinic', role: 'Nurse', city: 'Soweto', province: 'Gauteng', when: 'Friday', hours: '07:00–19:00', status: 'offered' },
  { id: 's4', facility: 'Sea Point Nursing', role: 'Nurse', city: 'Cape Town', province: 'Western Cape', when: 'Monday', hours: '07:00–19:00', status: 'held', locumId: 'l6' },
  { id: 's5', facility: 'Hatfield Medical', role: 'GP', city: 'Pretoria', province: 'Gauteng', when: 'Today', hours: '08:00–17:00', status: 'filled', locumId: 'l2' },
]

export type Message = { from: 'us' | 'them' | 'auto' | 'note'; text: string; at: string }
export type Chat = { id: string; name: string; about: string; locumId?: string; unread: number; owner: string; windowOpen: boolean; messages: Message[] }

export const chats: Chat[] = [
  { id: 'l1', name: 'Dr Naledi Khumalo', about: 'GP, Centurion', locumId: 'l1', unread: 1, owner: 'Zanele', windowOpen: true, messages: [
    { from: 'them', text: 'Morning. I have Wednesday to Friday open this week if anything comes up near Centurion.', at: '07:42' }] },
  { id: 'p1', name: 'Irene Family Practice', about: 'Practice, Centurion', unread: 2, owner: 'Unassigned', windowOpen: true, messages: [
    { from: 'them', text: 'Hi, our doctor is off sick tomorrow. Can you find a GP for 08:00 to 17:00?', at: '08:05' },
    { from: 'auto', text: 'Thanks, we have logged this as an urgent shift. A coordinator will confirm shortly.', at: '08:05' },
    { from: 'them', text: 'Great, parking is at the back entrance.', at: '08:07' }] },
  { id: 'l3', name: 'Dr Aisha Patel', about: 'GP, Midrand', locumId: 'l3', unread: 0, owner: 'Zanele', windowOpen: true, messages: [
    { from: 'auto', text: 'Your HPCSA registration expires in 18 days. Upload the renewal through your secure profile link.', at: '06:30' },
    { from: 'them', text: 'Thanks, I will do it tonight.', at: '06:51' }] },
  { id: 'l2', name: 'Dr Pieter Venter', about: 'GP, Pretoria', locumId: 'l2', unread: 0, owner: 'Kagiso', windowOpen: false, messages: [
    { from: 'us', text: 'You’re confirmed at Hatfield Medical. Ask for the practice manager on arrival.', at: 'Mon' },
    { from: 'them', text: 'Perfect, see them then.', at: 'Mon' },
    { from: 'note', text: 'Prefers shifts north of the Jukskei.', at: 'Mon' }] },
]

export const automations = [
  { id: 'urgent', name: 'Log urgent shift requests', when: 'A practice writes “sick”, “urgent” or “tomorrow”', then: 'Create an open shift and tell a coordinator', on: true },
  { id: 'expiry', name: 'Chase expiring credentials', when: '30, 14 and 3 days before a registration or indemnity expires', then: 'Send the secure upload link', on: true },
  { id: 'arrive', name: 'Day-before reminder', when: '18:00 the day before a confirmed shift', then: 'Send address, parking and contact name', on: true },
  { id: 'quiet', name: 'Quiet hours', when: 'Between 20:00 and 06:00', then: 'Hold non-urgent messages until morning', on: true },
  { id: 'stop', name: 'Respect STOP', when: 'Anyone replies STOP', then: 'Remove their opt-in and confirm it', on: true },
  { id: 'feedback', name: 'After-shift check-in', when: 'Two hours after a shift ends', then: 'Ask both sides for a rating and the timesheet', on: false },
]
