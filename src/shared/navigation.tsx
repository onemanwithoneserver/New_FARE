import { createContext, useContext } from 'react'

export type PageViewId =
  | 'home'
  | 'home-02'
  | 'fare-real-estate-manage'
  | 'find-a-job'
  | 'find-freelance-work'
  | 'learn'
  | 'practice'
  | 'trainers'
  | 'trainers-02'
  | 'contact-us'
  | 'hire-an-employee'
  | 'hire-a-channel-partner'
  | 'hire-a-trainer'
  | 'hire-associates-leads'
  | 'improve-team-performance'

interface NavigationContextValue {
  activePage: PageViewId
  onNavigate?: (page: PageViewId, hash?: string) => void
  quizBarMinimized: boolean
  setQuizBarMinimized: (minimized: boolean) => void
}

export const NavigationContext = createContext<NavigationContextValue>({
  activePage: 'home',
  quizBarMinimized: false,
  setQuizBarMinimized: () => {},
})

export const pagePaths: Record<PageViewId, string> = {
  home: '/',
  'home-02': '/home-02',
  'fare-real-estate-manage': '/fare-real-estate-manage',
  'find-a-job': '/find-a-job',
  'find-freelance-work': '/find-freelance-work',
  learn: '/learn',
  practice: '/practice',
  trainers: '/trainers',
  'trainers-02': '/trainers-02',
  'contact-us': '/contact-us',
  'hire-an-employee': '/hire-an-employee',
  'hire-a-channel-partner': '/hire-a-channel-partner',
  'hire-a-trainer': '/hire-a-trainer',
  'hire-associates-leads': '/hire-associates-leads',
  'improve-team-performance': '/improve-team-performance',
}

export const pageTitles: Record<PageViewId, string> = {
  home: 'FARE — Finishing Academy for Real Estate',
  'home-02': 'Home 02 | FARE',
  'fare-real-estate-manage': 'FARE — Real Estate Manage',
  'find-a-job': 'Find a Job | FARE',
  'find-freelance-work': 'Find Freelance Work | FARE',
  learn: 'Learn | FARE',
  practice: 'Practice | FARE',
  trainers: 'FARE for Trainers | FARE',
  'trainers-02': 'FARE for Trainers 02 | FARE',
  'contact-us': 'Contact Us | FARE',
  'hire-an-employee': 'Hire an Employee | FARE',
  'hire-a-channel-partner': 'Hire a Channel Partner | FARE',
  'hire-a-trainer': 'Hire a Trainer | FARE',
  'hire-associates-leads': 'Hire Associates & Leads | FARE',
  'improve-team-performance': 'Improve Team Performance | FARE',
}

const pathToPageMap: Record<string, PageViewId> = {
  '/': 'home',
  '/home-02': 'home-02',
  '/fare-real-estate-manage': 'fare-real-estate-manage',
  '/find-a-job': 'find-a-job',
  '/find-freelance-work': 'find-freelance-work',
  '/learn': 'learn',
  '/practice': 'practice',
  '/trainers': 'trainers',
  '/trainers-02': 'trainers-02',
  '/hire-a-trainer': 'hire-a-trainer',
  '/contact': 'contact-us',
  '/contact-us': 'contact-us',
  '/hire-an-employee': 'hire-an-employee',
  '/hire-a-channel-partner': 'hire-a-channel-partner',
  '/hire-associates-leads': 'hire-associates-leads',
  '/improve-team-performance': 'improve-team-performance',
  '/re-companies': 'hire-an-employee',
}

export function pageForPath(pathname: string): PageViewId {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/'
  return pathToPageMap[normalized] ?? 'home'
}

const internalRouteMap: Record<string, PageViewId> = {
  '/': 'home',
  '/home-02': 'home-02',
  '/fare-real-estate-manage': 'fare-real-estate-manage',
  '/find-a-job': 'find-a-job',
  '/find-freelance-work': 'find-freelance-work',
  '/learn': 'learn',
  '/practice': 'practice',
  '/trainers': 'trainers',
  '/trainers-02': 'trainers-02',
  '/contact': 'contact-us',
  '/contact-us': 'contact-us',
  '/hire-an-employee': 'hire-an-employee',
  '/hire-a-channel-partner': 'hire-a-channel-partner',
  '/hire-a-trainer': 'hire-a-trainer',
  '/hire-associates-leads': 'hire-associates-leads',
  '/improve-team-performance': 'improve-team-performance',
  '/re-companies': 'hire-an-employee',
  'https://fare.training': 'home',
  'https://fare.training/': 'home',
  'https://fare.training/home-02': 'home-02',
  'https://fare.training/fare-real-estate-manage': 'fare-real-estate-manage',
  'https://fare.training/find-a-job': 'find-a-job',
  'https://fare.training/find-freelance-work': 'find-freelance-work',
  'https://fare.training/learn': 'learn',
  'https://fare.training/practice': 'practice',
  'https://fare.training/trainers': 'trainers',
  'https://fare.training/trainers-02': 'trainers-02',
  'https://fare.training/hire-a-trainer': 'hire-a-trainer',
  'https://fare.training/contact': 'contact-us',
  'https://fare.training/contact-us': 'contact-us',
  'https://fare.training/hire-an-employee': 'hire-an-employee',
  'https://fare.training/hire-a-channel-partner': 'hire-a-channel-partner',
  'https://fare.training/hire-associates-leads': 'hire-associates-leads',
  'https://fare.training/improve-team-performance': 'improve-team-performance',
  'https://fare.training/re-companies': 'hire-an-employee',
}

export function resolveInternalPage(href: string): { page: PageViewId; hash?: string } | null {
  if (href.startsWith('#')) return null
  const [base, hash] = href.split('#')
  const page = internalRouteMap[base]
  if (!page) return null
  return { page, hash: hash ? `#${hash}` : undefined }
}

export function usePageNavigation() {
  return useContext(NavigationContext)
}

export function scrollToHash(hash: string) {
  const id = hash.startsWith('#') ? hash.slice(1) : hash
  if (!id) return
  const scrollTarget = () => {
    const el = document.getElementById(id)
    if (!el) return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
    return true
  }
  if (!scrollTarget()) {
    window.setTimeout(scrollTarget, 90)
  }
}
