export type View = 'today' | 'inbox' | 'shifts' | 'offer' | 'locums' | 'automations'
export const chapters: { view: View; title: string; body: string; gain: string }[] = [
  { view: 'today', title: 'Start with what needs you', body: 'Open shifts, unanswered chats and expiring credentials sit on one page, in the order to deal with them.', gain: 'The coordinator on duty knows the next job without scrolling through chats.' },
  { view: 'inbox', title: 'One number, the whole team', body: 'Every chat has an owner, internal notes and the person’s credentials beside it. ID numbers are stopped before they are sent.', gain: 'Nobody answers twice, and nobody asks a colleague to forward a screenshot.' },
  { view: 'offer', title: 'Offer a shift to the right people', body: 'Pick an open shift. The CRM shows who can take it and says why everyone else can’t. Then send the offer and watch the replies arrive.', gain: 'Someone with a lapsed registration never gets the message.' },
  { view: 'shifts', title: 'See every shift move', body: 'Shifts go from open to offered, held and filled. The first YES holds the shift, and you confirm it.', gain: 'No double bookings, because only one person can hold a shift.' },
  { view: 'locums', title: 'Credentials that don’t surprise you', body: 'Registration and indemnity dates are listed for every locum, with anything close to expiry marked.', gain: 'You deal with a renewal weeks ahead, not on the morning of the shift.' },
  { view: 'automations', title: 'Let the routine messages run', body: 'Reminders, expiry notices, quiet hours and opt-outs run by rules you can read and switch off.', gain: 'Coordinators spend their time on the shifts that are hard to fill.' },
]
