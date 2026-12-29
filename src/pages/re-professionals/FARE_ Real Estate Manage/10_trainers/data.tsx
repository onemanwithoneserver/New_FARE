import { green, SITE, WHATSAPP_CALL } from '../../../../shared/theme'

export const eyebrow = 'For trainers'
export const title = 'Lead the change in Real Estate'
export const intro = 'Handhold professionals from the session to their next role.'
export const path = { label: 'See the trainer path', href: `${SITE}/trainers` }
export const journeyTitle = 'You, the trainer, at every step'

export const journey = [
  { label: 'Session', background: green, color: '#FFFFFF' },
  { label: 'Practice', background: '#2F7F76', color: '#FFFFFF' },
  { label: 'Real customer', background: '#5BB7AD', color: green },
  { label: 'Next role', background: '#ECE5D3', color: green },
]

export const powerTitle = 'More power to your expertise'
export const powers = [
  { title: 'FARE brings the RE professionals', text: 'Individuals on the app. Companies through the Trainer Directory.' },
  { title: 'FARE provides the tools', text: 'Quizzes, mock scenarios, sales planner and call reviews.' },
  { title: 'Together, we create and deliver', text: 'Build new content with us, or bring your own.' },
]

export const modelsTitle = 'Two models. You choose.'
export const models = [
  { title: '100% Trainer Branded', points: ['Your brand', 'Your content', 'Your price', 'Your decisions'], note: 'For your own course or brand', background: '#FBF3DB' },
  { title: 'Co-branded', points: ['Both names, side by side', 'Created and delivered together'], note: 'For building with FARE', background: '#E8F2EF' },
]

export const talk = {
  text: 'Your expertise can help Real Estate teams. Legal, Vastu, finance, AI and more.',
  label: 'Talk to us',
  href: WHATSAPP_CALL,
}
