import type { ReactNode } from 'react'
import { SITE, WHATSAPP_CALL } from '../../../../shared/theme'

export const tagline = 'Practice Real Estate. Build your skills. Find opportunities.'

export type SocialKind = 'instagram' | 'linkedin' | 'youtube' | 'x' | 'facebook' | 'whatsapp'

export const socials: { kind: SocialKind; label: string; href: string; icon: ReactNode }[] = [
  {
    kind: 'instagram',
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
    kind: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/fare.training',
    icon: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
        <path d="M7.5 10.5V17M7.5 7.2v.01M11.5 17v-6.5M11.5 13.5a2.6 2.6 0 0 1 5.2 0V17" />
      </>
    ),
  },
  {
    kind: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@fare.training',
    icon: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10 9.2l5 2.8-5 2.8V9.2z" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    kind: 'x',
    label: 'X',
    href: 'https://x.com/fare_training',
    icon: <path d="M4.5 4.5l6.4 8.4L4.2 19.5h2.1l5.5-5.7 4.4 5.7h4.3l-6.7-8.8 6-6.2h-2.1l-4.9 5.1-3.9-5.1H4.5z" fill="currentColor" stroke="none" />,
  },
  {
    kind: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/fare.training',
    icon: <path d="M14.5 4.5h2.4V1.5h-2.9c-3 0-4.5 1.8-4.5 4.6v2.4H7v3.4h2.5v10.6h3.7V11.9h3l.5-3.4h-3.5V6.4c0-1.1.5-1.9 1.3-1.9z" fill="currentColor" stroke="none" />,
  },
  {
    kind: 'whatsapp',
    label: 'WhatsApp',
    href: WHATSAPP_CALL,
    icon: (
      <>
        <path d="M4.2 19.8l1.2-4.2A7.8 7.8 0 1 1 8.8 18.6l-4.6 1.2z" />
        <path d="M9.4 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.7 1.1 1.4 1.9 1.8.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.5c0 .5-.4 1-.9 1.2-.8.3-2.2.2-3.9-.7-1.6-.9-2.8-2.3-3.4-3.7-.4-1-.3-2 .1-2.6z" fill="currentColor" stroke="none" />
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
