import { grey, SITE, WHATSAPP_CALL } from '../../../../shared/theme'

export const title = 'Start your journey now'
export const intro = 'Choose where you fit.'

export const paths = [
  {
    title: 'Real Estate Learners',
    text: 'Employees, Freelancers, Students, Freshers, Career Switchers',
    textColor: grey,
    action: { label: 'Register free', href: `${SITE}/register` },
    background: '#EBF3F0',
    border: 'none',
  },
  {
    title: 'Trainers & Subject Matter Experts',
    text: 'Take your expertise further.',
    textColor: grey,
    action: { label: 'Get Early Access', href: `${SITE}/contact-us` },
    background: '#F4F0E5',
    border: 'none',
  },
  {
    title: 'Companies',
    text: 'Hire and develop your team.',
    textColor: '#3B3410',
    action: { label: 'Get Early Access', href: `${SITE}/contact-us` },
    background: '#FBF3DB',
    border: 'none',
  },
]

export const help = { text: 'Not sure where to start? ', label: 'Book a call', href: WHATSAPP_CALL }
