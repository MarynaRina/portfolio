import type { Page } from '../navigation'

export const contacts = {
  telegram: '',
  whatsapp: '',
}

export type WorkItem = {
  page: Exclude<Page, 'home'>
  name: string
  kind: string
  description: string
  tags: string[]
  image: string
  device: 'browser' | 'phone'
}

export const work: WorkItem[] = [
  {
    page: 'salon',
    name: 'Lumi Studio',
    kind: 'Beauty salon website',
    description:
      'Services, prices, a gallery and online booking. Clients pick a time themselves instead of texting back and forth.',
    tags: ['Website', 'Online booking', 'Mobile-first'],
    image: 'previews/salon.jpg',
    device: 'browser',
  },
  {
    page: 'barber',
    name: 'Oskar Barber',
    kind: 'Booking bot',
    description:
      'A chat bot that books a haircut in a few taps and drops it straight into the owner’s schedule, day and night.',
    tags: ['Telegram bot', 'Booking', 'Owner dashboard'],
    image: 'previews/barber.jpg',
    device: 'phone',
  },
  {
    page: 'cafe',
    name: 'Ziarno',
    kind: 'QR menu for a café',
    description:
      'Guests scan a code on the table, browse the menu with photos and order from their phone. No app to install.',
    tags: ['Web app', 'QR menu', 'Ordering'],
    image: 'previews/cafe.jpg',
    device: 'phone',
  },
]

export const audiences = [
  'Beauty salons',
  'Barbershops',
  'Cafés',
  'Dental clinics',
  'Car services',
  'Tutors',
  'Photographers',
  'Fitness studios',
]

export type Price = { title: string; description: string; from: number; note?: string }

export const prices: Price[] = [
  {
    title: 'Landing page',
    description: 'One page that explains what you do, what it costs and how to book.',
    from: 900,
  },
  {
    title: 'Business website',
    description: '4–6 pages: services, prices, gallery, contacts. Looks great on phones.',
    from: 2000,
  },
  {
    title: 'Simple bot',
    description: 'Answers common questions and collects requests from your clients.',
    from: 600,
  },
  {
    title: 'Booking or payment bot',
    description: 'Free time slots, reminders for clients, instant notifications for you.',
    from: 1500,
    note: 'Great for salons',
  },
  {
    title: 'Mobile app',
    description: 'Android in Kotlin, or Android and iOS together in React Native.',
    from: 5000,
  },
  {
    title: 'Fixes and improvements',
    description: 'Bugs, new features, or a project someone else never finished.',
    from: 150,
  },
]

export const process = [
  { title: 'You write to me', description: 'A few sentences about your business and what you want to get.' },
  { title: 'I send a price', description: 'You know the price and the date before any work begins.' },
  { title: 'I build, you watch', description: '50% to start. You see early versions and tell me what to change.' },
  { title: 'We launch', description: 'I hand over the finished work and show you how to use it. The other 50%.' },
]

export const faq = [
  {
    question: 'How long does a project take?',
    answer: 'It depends on the size. You get a date together with the price, before we start.',
  },
  {
    question: 'Do I need my own domain and hosting?',
    answer:
      'If you have them, great. If not, I will help you choose and set them up. A domain is paid to the registrar, usually once a year.',
  },
  {
    question: 'Can I change texts and prices myself?',
    answer: 'We decide that at the start. I can build the site so the things you change often are easy to edit.',
  },
  {
    question: 'How does payment work?',
    answer: '50% to start and 50% when the work is finished. Nothing is hidden, the price you hear is the price you pay.',
  },
]
