export const site = {
  url: 'https://locumstaff.co.za',
  // Where this site is hosted now. Change it when the site moves to its own domain.
  host: 'https://locumstaff.che-df2.workers.dev',
  register: 'https://locumstaff.co.za/register',
  login: 'https://locumstaff.co.za/login',
  ios: 'https://apps.apple.com/za/app/locumstaff/id6796784093',
  android: 'https://play.google.com/store/apps/details?id=com.locumlink.app',
  phone: '0800 014 779',
  phoneHref: 'tel:0800014779',
  address: '29 Sotogrande Street, Silver Lakes, Pretoria, 0081',
  hours: 'Monday to Friday, 08:00 to 17:00',
}

export const nav = [
  ['/locums/', 'For locums'],
  ['/practices/', 'For practices'],
  ['/groups/', 'Provider groups'],
  ['/whatsapp/', 'WhatsApp CRM'],
  ['/guides/', 'Guides'],
] as const

export const steps = {
  practices: [
    ['Create your account', 'Register your practice or facility and verify your details.'],
    ['Post the shift', 'Set the role, dates, specialty and what you will pay.'],
    ['Review your matches', 'See verified practitioners who fit the shift.'],
    ['Confirm', 'Choose your locum, sign the agreement and get them in place.'],
  ],
  locums: [
    ['Create your profile', 'Upload your registration, specialties and availability once.'],
    ['Browse shifts', 'Filter locum and permanent roles by specialty, place and length.'],
    ['Apply with one tap', 'Your profile goes straight to the practice. No CV emails.'],
    ['Start work', 'Confirm the placement, receive your contract and go.'],
  ],
}
