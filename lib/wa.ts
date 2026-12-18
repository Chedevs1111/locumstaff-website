import { site } from './site.ts'

// The suggested WhatsApp Business profile. Limits are Meta's, checked by tests/wa.test.ts.
export const profile = {
  name: 'LocumStaff',
  about: 'Verified locums for South African practices.',
  description: `LocumStaff fills shifts at GP, dental, pharmacy and nursing practices, hospitals and clinics with locums whose registration has been checked.\n\nPractices: tell us the role, town and time.\nLocums: get shift offers here and reply Yes or No. Reply STOP at any time.\n\nOpen ${site.hours}. Urgent shift? Phone ${site.phone}.\n\nPlease don’t send patient details in this chat.`,
  category: 'Professional Services',
  address: site.address,
  website: site.url,
}

export type Effect = { by: 'Automatic' | 'Coordinator'; text: string }
export type Step = { say: string; options?: [label: string, next: string][]; crm: Effect[] }

/** The four buttons a new visitor sees in an empty chat. */
export const starters: [label: string, next: string][] = [
  ['I need a locum', 'role'],
  ['I want to find shifts', 'registered'],
  ['Ask about my documents', 'documents'],
  ['Speak to a person', 'person'],
]

const auto = (text: string): Effect => ({ by: 'Automatic', text })
const staff = (text: string): Effect => ({ by: 'Coordinator', text })

// {role} and {when} are filled in with what the person picked.
export const steps: Record<string, Step> = {
  role: { say: 'Of course. Which profession do you need?', options: [['General practitioner', 'when'], ['Dentist', 'when'], ['Pharmacist', 'when'], ['Nurse', 'when']], crm: [auto('New contact saved and tagged “Practice”')] },
  when: { say: 'When is the shift?', options: [['Tomorrow', 'needDone'], ['Later this week', 'needDone'], ['Another day', 'needDone']], crm: [auto('Answer saved in the chat: {role}')] },
  needDone: { say: 'Thank you. A coordinator will check the details with you here, then offer the shift to locums who fit. Please don’t send patient details in this chat.', crm: [auto('Chat assigned to a coordinator'), staff('Adds the shift: {role}, {when}')] },
  // Not a plain “Yes”: the CRM reads that as accepting an open shift offer.
  registered: { say: 'Are you already registered with LocumStaff?', options: [['Yes, I’m registered', 'optIn'], ['Not yet', 'register']], crm: [auto('New contact saved and tagged “Locum”')] },
  register: { say: 'Please register first at locumstaff.co.za/register. We check your council registration before we offer you any shift.', crm: [auto('Tagged “Not registered yet”')] },
  optIn: { say: 'Would you like shift offers here on WhatsApp? You can reply STOP at any time.', options: [['Yes, send me shifts', 'optedIn'], ['No thanks', 'noOffers']], crm: [] },
  optedIn: { say: 'Thank you. We’ll check your registration, then message you when a shift fits.', options: [['See an example offer', 'offer']], crm: [auto('Tagged “Wants offers”'), staff('Checks the registration and ticks the opt-in box')] },
  noOffers: { say: 'No problem. You can still find shifts in the LocumStaff app.', crm: [auto('No shift offers will be sent')] },
  offer: { say: 'GP shift in Centurion: Monday, 08:00 to 17:00. Can you take it?', options: [['Yes', 'held'], ['No', 'declined']], crm: [staff('Sends the offer to every locum who fits')] },
  held: { say: 'Thank you. We’re holding this shift for you and will confirm with the practice now.', crm: [auto('Shift held. Nobody else can take it'), staff('Checks with the practice, then confirms')] },
  declined: { say: 'No problem, thanks for letting us know.', crm: [auto('Marked as declined')] },
  documents: { say: 'Please upload documents in the LocumStaff app, not in this chat, so they stay private. Is something else wrong? A coordinator will reply here.', crm: [auto('Tagged “Documents” and assigned to a coordinator')] },
  person: { say: `A coordinator will reply here. We’re open ${site.hours}. If it’s urgent, phone ${site.phone}.`, crm: [auto('Chat assigned to a coordinator')] },
}
