/**
 * Everything the website says, in one place. Wording follows the Hamrah app so the site and the app
 * promise the same things. `TBD(...)` marks a fact the owner has not decided yet: it renders as a
 * visible gold placeholder so it cannot go live unnoticed.
 */

export type Tbd = { tbd: string };
export const TBD = (label: string): Tbd => ({ tbd: label });
export const isTbd = (v: unknown): v is Tbd => typeof v === 'object' && v !== null && 'tbd' in v;

export const SITE = {
  name: 'Hamrah',
  url: 'https://hamrah.example', // [domain to be decided]
  description: 'Book a vetted local driver at Skardu Airport at a fixed price, before you land. Download the Hamrah app.',
  /** App store links: null until the apps are published (buttons show "Coming soon"). */
  stores: { ios: null as string | null, android: null as string | null },
  support: { whatsapp: TBD('Support number'), hours: TBD('Support hours') },
};

export const NAV = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/drivers/', label: 'Our drivers' },
  { href: '/help/', label: 'Help' },
];

export const FOOTER_LINKS = [
  { href: '/drivers/', label: 'Our drivers' },
  { href: '/help/', label: 'Help' },
  { href: '/terms/', label: 'Terms and refunds' },
  { href: '/drive/', label: 'Drive with Hamrah' },
  { href: '/privacy/', label: 'Privacy' },
];

/** Price per day for a car with its driver (the only vehicle with a confirmed price). Fuel is extra. */
export const CAR_PER_DAY = 11000;

/** Places guests often visit. Ideas only: guests go where they like, so there are no days or prices here. */
export type Place = { slug: string; title: string; summary: string; note?: string };
export const PLACES: Place[] = [
  { slug: 'skardu', title: 'Skardu valley', summary: 'Your trip starts here. Plan the stops with your driver and stop where you like.' },
  { slug: 'shigar', title: 'Shigar', summary: 'Shigar Fort, the cold desert and Blind Lake.' },
  { slug: 'khaplu', title: 'Khaplu', summary: 'The Khaplu palace. Stop where you like on the way.' },
  { slug: 'deosai', title: 'Deosai', note: 'June to September', summary: 'The Deosai plains and Sheosar Lake.' },
  { slug: 'own-route', title: 'Your own route', summary: 'Go where you like. Plan each day with your driver.' },
];

export const formatPKR = (n: number) => `PKR ${n.toLocaleString('en-US')}`;

export const STANDARDS = [
  'Has driven for 8 years or more',
  'Speaks English and Urdu',
  'Keeps a clean, checked vehicle',
  'Is polite and patient on every road',
  'Stops where you want to stop',
  'Pays for his own food and stay on trips',
  'Waits at arrivals with your name on a board',
];

export const HOW_IT_WORKS: Step[] = [
  { icon: 'map', title: 'Pick a driver and your days', body: 'Each driver has one vehicle and a price per day. Choose a start date and 1 to 30 days, and go where you like. You pay for fuel.' },
  { icon: 'wallet', title: 'Pay a 10% deposit', body: 'Send it by JazzCash, Easypaisa or bank transfer. Our team checks it and confirms your dates.' },
  { icon: 'landing', title: 'Meet your driver at arrivals', body: 'Your verified driver waits at Skardu Airport with your name. You pay the rest in cash, with a receipt.' },
];

export const GUARANTEES: Feature[] = [
  { icon: 'shield', title: 'Every driver is checked', body: 'Licence, vehicle papers and a test drive with our team. Each driver signs an agreement and leaves a security deposit.' },
  { icon: 'car', title: 'A backup vehicle', body: 'If a vehicle breaks down, we send another one to you.' },
  { icon: 'refund', title: 'Refunds when flights are cancelled', body: 'Move your booking to the new date, or get your deposit back in full.' },
  { icon: 'chat', title: 'Monitored chat and WhatsApp support', body: 'Talk to your driver in the app. Our team can step in at any time.' },
];

export type QA = { q: string; a: string };
export const FAQ_GROUPS: { title: string; items: QA[] }[] = [
  { title: 'Booking', items: [
    { q: 'Do I need an account to book?', a: 'No. You can book as a guest with your name and WhatsApp number. An account keeps your trips on any phone.' },
    { q: 'How far ahead can I book?', a: 'From tomorrow up to 12 months ahead. Book before you fly, so your driver is confirmed when you land.' },
    { q: 'Can I book for a group?', a: 'Yes. A van seats up to 10 guests. For a bigger group, message us on WhatsApp.' },
  ] },
  { title: 'Payments', items: [
    { q: 'How do I pay the deposit?', a: 'Send 10% by JazzCash, Easypaisa or bank transfer, then share the transaction ID or a screenshot in the app. Our team checks it by hand.' },
    { q: 'How do I pay the rest?', a: 'In cash to your driver: half at pickup and half on the last day. A 1-day trip is paid in full at pickup. You get a receipt in the app each time.' },
  ] },
  { title: 'At the airport', items: [
    { q: 'How do I find my driver?', a: 'Your driver waits in the Skardu Airport arrivals hall with your name on a board. Before you fly, the app shows their name, photo and number plate.' },
    { q: 'What if my flight is cancelled?', a: 'Your booking moves to your new date, or we refund your deposit in full.' },
  ] },
  { title: 'During your trip', items: [
    { q: 'Can I add extra days?', a: 'Yes. Add them in the app, with the same driver and vehicle. Book them in the app so our guarantees still cover you.' },
    { q: 'Is my chat with the driver private?', a: 'Chats are monitored by Hamrah to keep you safe. Phone numbers, links and emails are hidden.' },
    { q: 'What if the vehicle breaks down?', a: 'Your driver tells us and we send a backup vehicle to you.' },
  ] },
  { title: 'Cancelling', items: [
    { q: 'Can I cancel my booking?', a: 'Yes, in the app. If you cancel less than 48 hours before pickup, the deposit is not refunded.' },
  ] },
];
export const HOME_FAQ: QA[] = [
  FAQ_GROUPS[0].items[0], FAQ_GROUPS[2].items[0], FAQ_GROUPS[2].items[1], FAQ_GROUPS[3].items[0],
  { q: 'How do I contact support?', a: 'Message our team on WhatsApp. You talk to your driver in the app chat.' },
];

export type TermsSection = { id: string; title: string; paragraphs: (string | Tbd)[] };
export const TERMS: TermsSection[] = [
  { id: 'booking', title: 'Booking', paragraphs: ['You book in the Hamrah app. Pick a driver, a start date and the number of days (1 to 30), then enter your name, WhatsApp number and the number of guests.', 'After our team confirms your deposit, your driver accepts your trip and the app shows their name, photo and number plate.'] },
  { id: 'deposit', title: 'Deposit', paragraphs: ['10% confirms your booking. Pay by JazzCash, Easypaisa or bank transfer and share the proof in the app. We hold your dates for 12 hours while we check it.'] },
  { id: 'paying-the-rest', title: 'Paying the rest', paragraphs: ['Pay your driver in cash: half at pickup and half on the last day. A 1-day trip is paid in full at pickup. Your driver confirms each payment in the app, and you get a receipt.'] },
  { id: 'cancelling', title: 'Cancelling', paragraphs: ['Less than 48 hours before pickup, the deposit is not refunded.', TBD('Refund for cancelling more than 48 hours before pickup: to be confirmed')] },
  { id: 'flight-cancelled', title: 'Flight cancelled', paragraphs: ['Your booking moves to your new date, or we refund your deposit in full.'] },
  { id: 'extra-days', title: 'Extra days', paragraphs: ['Add extra days in the app, with the same driver and vehicle. Days arranged outside the app are not covered by our guarantees.'] },
  { id: 'chat', title: 'Chat and contact', paragraphs: ['You talk to your driver in the app chat, which our team can read to keep you safe. Phone numbers, links and emails are hidden. Our support team is on WhatsApp.'] },
  { id: 'guarantees', title: 'Our guarantees', paragraphs: ['A backup vehicle if anything goes wrong, refunds as described here, and support from our team. They cover bookings made in the app only.'] },
];

export type IconName = 'shield' | 'cash' | 'car' | 'suv' | 'van' | 'landing' | 'map' | 'chat' | 'check' | 'refund' | 'wallet' | 'arrow' | 'chevron' | 'menu' | 'close' | 'bell' | 'person' | 'group' | 'calendarAdd';
export type Step = { icon: IconName; title: string; body: string };
export type Feature = Step;
