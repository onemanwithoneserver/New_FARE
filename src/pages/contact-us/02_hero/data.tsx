export const hero = {
  eyebrow: 'Contact us',
  headlineLead: 'Not sure where to start? ',
  headlineHighlight: 'Start here.',
  intro: 'Tell us what you need. Our team will show you the right way.',
  callCta: { label: 'Call 95025 37979', href: 'tel:+919502537979' },
}

export const formCopy = {
  title: 'Tell us what you need',
  nameLabel: 'Your name',
  intentLabel: 'I want to',
  messageLabel: 'Anything we should know?',
  messagePlaceholder: 'Your company, area or question',
  submitLabel: 'Send on WhatsApp',
  helper: 'Opens WhatsApp with your message ready. You press send.',
  whatsappPhone: '919502537979',
}

export const intents = [
  'Hire an employee',
  'Hire a channel partner',
  'Hire a trainer',
  'Hire associates and leads',
  'Improve my team',
  'Find a job',
  'Find freelance work',
  'Join FARE as a trainer',
  'Something else',
] as const

export interface ContactHeroProps {
  name: string
  onName: (value: string) => void
  intent: string
  onIntent: (value: string) => void
  message: string
  onMessage: (value: string) => void
}
