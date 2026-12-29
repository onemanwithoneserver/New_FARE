import type { CardArtKind } from '../../../../shared/cardArt'
import { SITE } from '../../../../shared/theme'

export const quizzesCopy = {
  title: 'A new quiz every week',
  intro: 'Find out what you don’t know, before the buyer does.',
}

export interface QuizCard {
  title: string
  description: string
  tags: string[]
  action: string
  href: string
  featured?: boolean
  art: CardArtKind
}

export const quizzes: QuizCard[] = [
  {
    title: '2026 RE Market Recap',
    description: 'How well do you know Hyderabad’s year in Real Estate?',
    tags: ['10 questions', '3 minutes', 'Earn a badge'],
    action: 'Take the quiz',
    href: `${SITE}/recap-quiz`,
    featured: true,
    art: 'recap-badge',
  },
  {
    title: 'Location and Micro-Markets',
    description: 'Kompally, Medchal, Gachibowli and more. Know what to say.',
    tags: ['Location', 'Every week'],
    action: 'Log in to take it',
    href: `${SITE}/login`,
    featured: true,
    art: 'location-pin',
  },
  {
    title: 'Legal and Approvals',
    description: 'Layouts, title, RERA. Answer without calling your senior.',
    tags: ['Approvals', 'Basic'],
    action: 'Log in to take it',
    href: `${SITE}/login`,
    art: 'legal-doc',
  },
  {
    title: 'Land and Property Basics',
    description: 'The terms every buyer expects you to know.',
    tags: ['Basics', 'Freshers'],
    action: 'Log in to take it',
    href: `${SITE}/login`,
    art: 'apartments',
  },
  {
    title: 'Advanced quizzes',
    description: 'For people who find the basic ones easy.',
    tags: ['Every topic', 'Advanced'],
    action: 'Log in to take it',
    href: `${SITE}/login`,
    art: 'advanced-chart',
  },
]
