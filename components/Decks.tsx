'use client'
import Link from 'next/link'
import { site } from '@/lib/site'
import { Deck, type Slide } from './Deck'
import { ApplyScene, BoardScene, ConfirmScene, ExpiryScene, GapScene, GuardScene, InboxScene, MatchScene, OfferScene, PaperScene, PostScene, PrivateScene, RaceScene } from './Scenes'

const app: Slide[] = [
  { title: 'How LocumStaff works', text: 'From an open shift to a checked, booked locum, in six steps.' },
  { title: 'A shift opens', text: 'Someone is sick or on leave, and the roster has a gap.', gain: 'Patients are still booked for that day.', scene: <GapScene /> },
  { title: 'The practice posts it', text: 'Role, date, place and rate go into one short form.', gain: 'No ringing around for names.', scene: <PostScene /> },
  { title: 'We show who fits', text: 'You see professionals whose identity, registration and documents have been checked.', gain: 'A lapsed registration is kept off the list.', scene: <MatchScene /> },
  { title: 'The locum applies with one tap', text: 'Alerts arrive on their phone, and their profile goes straight to the practice.', gain: 'No CV emails.', scene: <ApplyScene /> },
  { title: 'The practice confirms', text: 'Choose your locum, sign the agreement, and the gap is filled.', gain: 'Both sides know the booking is final.', scene: <ConfirmScene /> },
  { title: 'The paperwork follows', text: 'Approve the timesheet and it becomes an invoice, with a clean export for your bookkeeper.', gain: 'Every approval stays on record.', scene: <PaperScene /> },
  { title: 'Fill your next shift', text: 'Register as a practice or as a locum, or take LocumStaff with you on your phone.', actions: <><a className="btn btn-gold" href={site.register}>Register</a><a className="btn btn-outline" href={site.ios}>App Store</a><a className="btn btn-outline" href={site.android}>Google Play</a></> },
]

const crm: Slide[] = [
  { title: 'How the WhatsApp CRM works', text: 'From “our doctor is off sick” to a confirmed, checked locum.' },
  { title: 'One number, the whole team', text: 'Every WhatsApp chat lands in a shared inbox, and each one has an owner.', gain: 'Nobody answers twice.', scene: <InboxScene /> },
  { title: 'Offers go to the right people', text: 'The CRM lists who can take the shift and says why everyone else can’t.', gain: 'It checks again when a locum says yes.', scene: <OfferScene /> },
  { title: 'The first YES holds the shift', text: 'Two locums can answer in the same second. Only one can ever get the shift.', gain: 'The other is told straight away.', scene: <RaceScene /> },
  { title: 'Watch every shift move', text: 'A reply moves the card to “Confirm now”. You check with the practice, then confirm.', gain: 'One look shows what still needs cover.', scene: <BoardScene /> },
  { title: 'The practice stays private', text: 'An offer shows only the profession, town and time. The name and address follow once you confirm.', gain: 'Only the booked locum sees them.', scene: <PrivateScene /> },
  { title: 'Expired papers can’t slip through', text: 'Registration and indemnity must be valid on the day of the shift.', gain: 'You get a warning 30 days ahead.', scene: <ExpiryScene /> },
  { title: 'Careful by design', text: 'Typed ID numbers are blocked, STOP is respected, and a failed message never loses a booking.', scene: <GuardScene /> },
  { title: 'Three decisions before you go live', text: 'Which number to register with Meta, where the database is hosted, and who owns the inbox after hours.', actions: <><Link className="btn btn-gold" href="/crm/">Try the demo</Link><Link className="btn btn-outline" href="/present/app/">How the app works</Link></> },
]

export const AppDeck = () => <Deck slides={app} exit="/" />
export const CrmDeck = () => <Deck slides={crm} exit="/whatsapp/" />
