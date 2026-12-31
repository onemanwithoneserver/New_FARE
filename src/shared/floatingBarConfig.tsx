import {
  BookOpenText,
  Briefcase,
  Buildings,
  ChalkboardTeacher,
  ChatCircleDots,
  Compass,
  Handshake,
  Target,
  TrendUp,
  Trophy,
  UserCheck,
  UsersThree,
} from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { pageForPath, type PageViewId } from './navigation'
import { SITE } from './theme'

export type FloatingBarIconKey =
  | 'trophy'
  | 'buildings'
  | 'briefcase'
  | 'compass'
  | 'book'
  | 'target'
  | 'chalkboard'
  | 'chat'
  | 'userCheck'
  | 'handshake'
  | 'users'
  | 'trendUp'

export interface FloatingBarRouteConfig {
  id: string
  shortName: string
  titleLead?: string
  titleGold?: string
  titleTail?: string
  title: string
  struckPrice?: string
  subtitle?: string
  action: string
  href: string
  external?: boolean
  iconKey: FloatingBarIconKey
}

const pageConfigs: Record<PageViewId, FloatingBarRouteConfig> = {
  home: {
    id: 'home',
    shortName: '2026 Hyd Quiz',
    title: '2026 Hyd Market at a glance',
    subtitle: '3 Mins FREE Quiz',
    action: 'Take the quiz',
    href: `${SITE}/recap-quiz`,
    iconKey: 'trophy',
  },
  'home-02': {
    id: 'home-02',
    shortName: '2026 Hyd Quiz',
    title: '2026 Hyd Market at a glance',
    subtitle: '3 Mins FREE Quiz',
    action: 'Take the quiz',
    href: `${SITE}/recap-quiz`,
    iconKey: 'trophy',
  },
  'fare-real-estate-manage': {
    id: 'fare-real-estate-manage',
    shortName: 'RE Career Hub',
    title: '2026 Hyd Market at a glance',
    subtitle: '3 Mins FREE Quiz',
    action: 'Take the quiz',
    href: `${SITE}/recap-quiz`,
    iconKey: 'buildings',
  },
  'find-a-job': {
    id: 'find-a-job',
    shortName: 'Create Profile',
    title: 'Create your FARE Profile',
    struckPrice: 'Rs.1,999/-',
    subtitle: ' FREE. Limited time offer',
    action: 'Register',
    href: `${SITE}/register`,
    iconKey: 'briefcase',
  },
  'find-freelance-work': {
    id: 'find-freelance-work',
    shortName: 'Work Near You',
    title: 'Work near you.',
    subtitle: 'Is your profile ready?',
    action: 'Create it',
    href: `${SITE}/register`,
    iconKey: 'compass',
  },
  learn: {
    id: 'learn',
    shortName: 'Learn More',
    title: 'What does your senior know',
    subtitle: 'that you don’t?',
    action: 'Find out',
    href: `${SITE}/register`,
    iconKey: 'book',
  },
  practice: {
    id: 'practice',
    shortName: 'Try a Quiz',
    title: '“Your price is too high.”',
    subtitle: 'Now what?',
    action: 'Try a quiz',
    href: `${SITE}/recap-quiz`,
    iconKey: 'target',
  },
  trainers: {
    id: 'trainers',
    shortName: '2X Revenue',
    titleGold: '2X',
    titleTail: ' your revenue now',
    title: '2X your revenue now',
    action: 'Book a demo',
    href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20am%20a%20trainer.%20I%20want%20to%20book%20a%20demo.',
    external: true,
    iconKey: 'chalkboard',
  },
  'trainers-02': {
    id: 'trainers-02',
    shortName: '2X Revenue',
    titleGold: '2X',
    titleTail: ' your revenue now',
    title: '2X your revenue now',
    action: 'Book a demo',
    href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20am%20a%20trainer.%20I%20want%20to%20book%20a%20demo.',
    external: true,
    iconKey: 'chalkboard',
  },
  'contact-us': {
    id: 'contact-us',
    shortName: 'Contact FARE',
    title: 'Talk to our team in Hyderabad',
    subtitle: 'Quick enquiries & partnerships',
    action: 'Call now',
    href: 'tel:+919502537979',
    iconKey: 'chat',
  },
  'hire-an-employee': {
    id: 'hire-an-employee',
    shortName: 'Post First Job',
    titleLead: 'Post your ',
    titleGold: 'first job',
    title: 'Post your first job',
    action: 'Book free demo',
    href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20to%20hire%20employees.%20Please%20book%20a%20free%20demo.',
    external: true,
    iconKey: 'userCheck',
  },
  'hire-a-channel-partner': {
    id: 'hire-a-channel-partner',
    shortName: 'Channel Partners',
    title: 'Big group.',
    subtitle: 'Who is really selling?',
    action: 'Book a call',
    href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20want%20to%20book%20a%20call%20about%20channel%20partners%20for%20our%20project.',
    external: true,
    iconKey: 'handshake',
  },
  'hire-a-trainer': {
    id: 'hire-a-trainer',
    shortName: 'Hire a Trainer',
    title: 'Last training.',
    subtitle: 'What changed after it?',
    action: 'Book a call',
    href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20want%20to%20book%20a%20call%20about%20a%20trainer%20for%20our%20team.',
    external: true,
    iconKey: 'chalkboard',
  },
  'hire-associates-leads': {
    id: 'hire-associates-leads',
    shortName: 'Hire Associates',
    titleLead: 'Hire your ',
    titleGold: 'next associate',
    title: 'Hire your next associate',
    action: 'Book a demo',
    href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20a%20free%20demo%20on%20hiring%20associates%20and%20leads.',
    external: true,
    iconKey: 'users',
  },
  'improve-team-performance': {
    id: 'improve-team-performance',
    shortName: 'Team Trial',
    title: 'Every team has a leak.',
    subtitle: 'Free demo & trial access',
    action: 'Book now',
    href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20a%20free%20demo%20and%20trial%20access%20for%20our%20sales%20team.',
    external: true,
    iconKey: 'trendUp',
  },
}

const exactPathOverrides: Record<string, Partial<FloatingBarRouteConfig>> = {
  '/re-companies': {
    id: 're-companies',
    shortName: 'For Companies',
  },
}

export function getFloatingBarConfig(pathname: string): FloatingBarRouteConfig {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/'
  const pageId = pageForPath(normalized)
  const base = pageConfigs[pageId] ?? pageConfigs.home
  const override = exactPathOverrides[normalized]
  return override ? { ...base, ...override } : base
}

export function renderFloatingBarIcon(key: FloatingBarIconKey, size = 20): ReactNode {
  switch (key) {
    case 'buildings':
      return <Buildings aria-hidden="true" size={size} weight="duotone" />
    case 'briefcase':
      return <Briefcase aria-hidden="true" size={size} weight="duotone" />
    case 'compass':
      return <Compass aria-hidden="true" size={size} weight="duotone" />
    case 'book':
      return <BookOpenText aria-hidden="true" size={size} weight="duotone" />
    case 'target':
      return <Target aria-hidden="true" size={size} weight="duotone" />
    case 'chalkboard':
      return <ChalkboardTeacher aria-hidden="true" size={size} weight="duotone" />
    case 'chat':
      return <ChatCircleDots aria-hidden="true" size={size} weight="duotone" />
    case 'userCheck':
      return <UserCheck aria-hidden="true" size={size} weight="duotone" />
    case 'handshake':
      return <Handshake aria-hidden="true" size={size} weight="duotone" />
    case 'users':
      return <UsersThree aria-hidden="true" size={size} weight="duotone" />
    case 'trendUp':
      return <TrendUp aria-hidden="true" size={size} weight="duotone" />
    case 'trophy':
    default:
      return <Trophy aria-hidden="true" size={size} weight="duotone" />
  }
}
