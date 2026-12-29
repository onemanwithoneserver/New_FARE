import { createContext, useContext } from 'react'

export type PageViewId =
  | 'home'
  | 'fare-real-estate-manage'
  | 'find-a-job'
  | 'find-freelance-work'
  | 'learn'
  | 'practice'
  | 'trainers'
  | 'contact-us'
  | 'hire-an-employee'
  | 'hire-a-channel-partner'
  | 'hire-associates-leads'
  | 'improve-team-performance'

interface NavigationContextValue {
  activePage: PageViewId
  onNavigate?: (page: PageViewId, hash?: string) => void
}

export const NavigationContext = createContext<NavigationContextValue>({
  activePage: 'home',
})

const internalRouteMap: Record<string, PageViewId> = {
  '/': 'fare-real-estate-manage',
  'https://fare.training': 'fare-real-estate-manage',
  'https://fare.training/': 'fare-real-estate-manage',
  'https://fare.training/find-a-job': 'find-a-job',
  'https://fare.training/find-freelance-work': 'find-freelance-work',
  'https://fare.training/learn': 'learn',
  'https://fare.training/practice': 'practice',
  'https://fare.training/trainers': 'trainers',
  'https://fare.training/contact-us': 'contact-us',
  'https://fare.training/hire-an-employee': 'hire-an-employee',
  'https://fare.training/hire-a-channel-partner': 'hire-a-channel-partner',
  'https://fare.training/hire-associates-leads': 'hire-associates-leads',
  'https://fare.training/improve-team-performance': 'improve-team-performance',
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
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}
