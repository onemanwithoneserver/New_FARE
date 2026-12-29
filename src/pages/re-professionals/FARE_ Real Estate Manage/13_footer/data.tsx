import type { ReactNode } from 'react'
import { SITE } from '../../../../shared/theme'

export const tagline = 'Practice Real Estate. Build your skills. Find opportunities.'

export const socials: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/fare.training/',
    icon: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/fare.training',
    icon: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
        <path d="M7.5 10.5V17M7.5 7.2v.01M11.5 17v-6.5M11.5 13.5a2.6 2.6 0 0 1 5.2 0V17" />
      </>
    ),
  },
]

export const linkGroups = [
  {
    title: 'Who it is for',
    links: [
      ['Find a Job', `${SITE}/find-a-job`],
      ['Find Freelance Work', `${SITE}/find-freelance-work`],
      ['Practice', `${SITE}/practice`],
      ['Learn', `${SITE}/learn`],
      ['Trainers', `${SITE}/trainers`],
      ['Companies', `${SITE}/re-companies`],
    ],
  },
  {
    title: 'Get started',
    links: [
      ['Learner login', `${SITE}/login`],
      ['Early Access for trainers', `${SITE}/contact-us`],
      ['Early Access for companies', `${SITE}/contact-us`],
    ],
  },
]

export const contact = {
  title: 'Contact us',
  href: `${SITE}/contact-us`,
  phone: '95025 37979',
  phoneHref: 'tel:+919502537979',
  email: 'hello@yardstack.in',
  address: 'Office No 2, 3rd Floor, Mercado Building, above Vijetha Supermarket, Gundlapochampally, Hyderabad 500100',
}

export const legal = {
  copyright: '© 2026 FARE, Finishing Academy for Real Estate. Registered name: Yardstack Private Limited',
  links: ['Privacy policy', 'Terms of use'],
}
