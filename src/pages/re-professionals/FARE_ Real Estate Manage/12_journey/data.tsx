import { grey, ring, SITE, WHATSAPP_CALL } from '../../../../shared/theme'

export const title = 'Start your journey now'
export const intro = 'Choose where you fit.'

export const paths = [
  {
    title: 'Real Estate Learners',
    text: 'Employees, Freelancers, Students, Freshers, Career Switchers',
    textColor: grey,
    action: { label: 'Register free', href: `${SITE}/register` },
    background: '#F0F5F2',
    border: ring(0.12),
  },
  {
    title: 'Trainers & Subject Matter Experts',
    text: 'Take your expertise further.',
    textColor: grey,
    action: { label: 'Get Early Access', href: `${SITE}/contact-us` },
    background: '#F5F1E6',
    border: ring(0.09),
  },
  {
    title: 'Companies',
    text: 'Hire and develop your team.',
    textColor: '#3B3410',
    action: { label: 'Get Early Access', href: `${SITE}/contact-us` },
    background: '#FAF3DD',
    border: ring(0.09),
  },
]

export const help = { text: 'Not sure where to start? ', label: 'Book a call', href: WHATSAPP_CALL }
