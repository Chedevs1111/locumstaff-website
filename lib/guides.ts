export type Guide = { slug: string; title: string; summary: string; audience: string; sections: [string, string[]][]; source?: [string, string] }

export const guides: Guide[] = [
  {
    slug: 'check-a-locum-registration',
    title: 'How to check a locum’s registration before the first shift',
    summary: 'A short routine for practice managers, using the public council registers.',
    audience: 'Practices',
    source: ['HPCSA iRegister search', 'https://hpcsa.co.za/Dynamic/Search'],
    sections: [
      ['Search the register yourself', ['The HPCSA publishes a searchable iRegister. Search by name or registration number and compare the result with the person’s identity document.', 'Do this yourself. A certificate sent as a photo shows what was true on the day it was printed, and it can be altered.']],
      ['Check four things', ['The name matches the identity document.', 'The status is active.', 'The profession and category cover the work you need done.', 'Any conditions on the registration fit the shift.']],
      ['Keep a record', ['Save the date you checked, who checked and the result. Check again before each new booking, because a status can change between shifts.']],
      ['Nurses and pharmacists', ['The HPCSA does not register every profession. Nurses register with the South African Nursing Council and pharmacists with the South African Pharmacy Council, so use the right council’s register.']],
    ],
  },
  {
    slug: 'whatsapp-and-patient-privacy',
    title: 'Using WhatsApp for staffing without sharing patient details',
    summary: 'What belongs in a staffing chat, what does not, and where the rest should go.',
    audience: 'Practices and locums',
    sections: [
      ['Keep staffing separate from care', ['WhatsApp works well for “Can you cover Thursday?”. It is the wrong place for anything that identifies a patient. Use one number for staffing only and say so in the profile.']],
      ['Fine to send', ['Shift dates, times, role and area.', 'Directions, parking and who to ask for on arrival.', 'A link to a secure page where documents can be uploaded.']],
      ['Keep out of chat', ['Patient names, file numbers, photos, results or diagnoses.', 'Identity numbers, bank details and copies of certificates.', 'Login details for practice software.']],
      ['Get consent first', ['Ask locums to opt in before you message them about shifts, record when they did, and make stopping as easy as replying STOP.']],
    ],
  },
  {
    slug: 'first-shift-handover',
    title: 'The first-shift handover: a one-page checklist',
    summary: 'Give a new locum what they need in the first fifteen minutes.',
    audience: 'Practices',
    sections: [
      ['Before they arrive', ['Send the address, parking, start time and a contact name.', 'Create their system login and test it.', 'Share the day’s booking pattern and expected patient numbers.']],
      ['In the first fifteen minutes', ['Show them the emergency trolley, oxygen and exits.', 'Introduce the nurse in charge and reception.', 'Explain how referrals, scripts and results are handled here.']],
      ['Before they leave', ['Agree what needs follow-up and who owns it.', 'Approve the timesheet while the details are fresh.', 'Ask what would have made the day easier.']],
    ],
  },
]
