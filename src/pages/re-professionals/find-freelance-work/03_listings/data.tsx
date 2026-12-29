import type { CardArtKind } from '../../../../shared/cardArt'
import { SITE } from '../../../../shared/theme'

export const searchCopy = {
  regionLabel: 'Find freelance work',
  searchLabel: 'Search',
  searchPlaceholder: 'Work or area',
  filtersButton: 'Filters',
  workLabel: 'Work',
  workAll: 'All work',
  areaLabel: 'Location',
  areaAll: 'All areas',
  propLabel: 'Property type',
  propAll: 'All types',
}

export const workOptions = ['Calls and support', 'Content', 'Sales', 'Site visits'] as const
export const areaOptions = ['Bhongir', 'Kandukur', 'Kompally', 'Maheshwaram', 'Medchal', 'Shadnagar', 'Tellapur', 'Tukkuguda'] as const
export const propOptions = ['Apartments', 'Farm land', 'Open plots', 'Villas'] as const

export const listingsCopy = {
  title: 'Freelance work',
  status: 'Sample listings.',
  featuredLabel: 'Featured',
  applyLabel: 'Log in to apply',
  loginHref: `${SITE}/login`,
  verifiedBold: 'Both sides are checked.',
  verifiedText: ' You verify once with PAN and Aadhaar, and it is a must to apply. Companies are checked by GST, RERA number and company PAN.',
}

export interface FreelanceListing {
  title: string
  companyPlaceholder: string
  area: (typeof areaOptions)[number]
  propertyType: (typeof propOptions)[number]
  work: (typeof workOptions)[number]
  featured?: boolean
  art: CardArtKind
}

export const freelanceListings: FreelanceListing[] = [
  {
    title: 'Associates and team leads for a new launch',
    companyPlaceholder: 'Real Estate company',
    area: 'Bhongir',
    propertyType: 'Open plots',
    work: 'Sales',
    featured: true,
    art: 'new-launch',
  },
  {
    title: 'Channel partners for a villa launch',
    companyPlaceholder: 'Builder name here',
    area: 'Tellapur',
    propertyType: 'Villas',
    work: 'Sales',
    featured: true,
    art: 'villas',
  },
  {
    title: 'Channel partners for ready apartments',
    companyPlaceholder: 'A verified company',
    area: 'Kompally',
    propertyType: 'Apartments',
    work: 'Sales',
    art: 'apartments',
  },
  {
    title: 'Reels creator for a new layout',
    companyPlaceholder: 'Real Estate company',
    area: 'Medchal',
    propertyType: 'Open plots',
    work: 'Content',
    art: 'reels',
  },
  {
    title: 'Farm land site guide',
    companyPlaceholder: 'Builder name here',
    area: 'Shadnagar',
    propertyType: 'Farm land',
    work: 'Site visits',
    art: 'farmland',
  },
  {
    title: 'Site visit executive',
    companyPlaceholder: 'A verified company',
    area: 'Tukkuguda',
    propertyType: 'Open plots',
    work: 'Site visits',
    art: 'plots-map',
  },
  {
    title: 'Lead calls for a plot project',
    companyPlaceholder: 'Real Estate company',
    area: 'Kandukur',
    propertyType: 'Open plots',
    work: 'Calls and support',
    art: 'chat',
  },
  {
    title: 'Plot registration support',
    companyPlaceholder: 'Builder name here',
    area: 'Maheshwaram',
    propertyType: 'Open plots',
    work: 'Calls and support',
    art: 'legal-doc',
  },
]

export interface ListingsProps {
  query: string
  onQuery: (value: string) => void
  work: string
  onWork: (value: string) => void
  area: string
  onArea: (value: string) => void
  prop: string
  onProp: (value: string) => void
  filtersOpen: boolean
  onToggleFilters: () => void
}
