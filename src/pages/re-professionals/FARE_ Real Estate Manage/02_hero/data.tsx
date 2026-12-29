import { SITE } from '../../../../shared/theme'

export const hero = {
  eyebrow: 'Finishing Academy for Real Estate',
  headline: ['Practice Real Estate.', 'Build your skills.', 'Find opportunities.'],
  highlight: 'On one platform.',
  intro: 'Face tough customers here, before you meet them at work. Then find jobs and freelance work that fit you.',
  register: { label: 'Register free', href: `${SITE}/register` },
  quiz: { label: 'Take the 2026 Recap quiz', href: `${SITE}/recap-quiz` },
}

export const audiences = [
  { label: 'For RE Professionals', quote: '“Where did I lose that customer?”', action: 'See where deals slip', href: '#lost' },
  { label: 'For Companies', quote: '“Where do I find the right people?”', action: 'Meet them on FARE', href: `${SITE}/re-companies` },
  { label: 'For Trainers & Experts', quote: '“How can I handhold them?”', action: 'See what happens after your session', href: `${SITE}/trainers` },
]
