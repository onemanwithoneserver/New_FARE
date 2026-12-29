import { SITE } from '../../../../shared/theme'

export type NavItem =
  | { label: string; href: string; current?: boolean }
  | { label: string; id: string; links: { label: string; href: string }[] }

export const navItems: NavItem[] = [
  { label: 'Home', href: '/', current: true },
  {
    label: 'RE Professionals',
    id: 'prosub',
    links: [
      { label: 'Find a Job', href: `${SITE}/find-a-job` },
      { label: 'Find Freelance Work', href: `${SITE}/find-freelance-work` },
      { label: 'Practice', href: `${SITE}/practice` },
      { label: 'Learn', href: `${SITE}/learn` },
    ],
  },
  { label: 'Trainers', href: `${SITE}/trainers` },
  {
    label: 'Companies',
    id: 'cosub',
    links: [
      { label: 'Hire an Employee', href: `${SITE}/hire-an-employee` },
      { label: 'Hire a Channel Partner', href: `${SITE}/hire-a-channel-partner` },
      { label: 'Hire a Trainer', href: `${SITE}/hire-a-trainer` },
      { label: 'Improve Team Performance', href: `${SITE}/improve-team-performance` },
      { label: 'Hire Associates & Leads', href: `${SITE}/hire-associates-leads` },
    ],
  },
  { label: 'Contact', href: `${SITE}/contact-us` },
]

export const languages = [
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'te', name: 'తెలుగు', short: 'తె' },
  { code: 'hi', name: 'हिंदी', short: 'हि' },
]

export const loginHref = `${SITE}/login`

export interface HeaderProps {
  openMenu: string | null
  onToggleMenu: (id: string) => void
  navOpen: boolean
  onToggleNav: () => void
  language: string
  onLanguage: (code: string) => void
  currentPath?: string
}
