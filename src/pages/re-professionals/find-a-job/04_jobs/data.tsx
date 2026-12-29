import { SITE } from '../../../../shared/theme'

export const jobsSection = {
  title: 'Jobs from verified companies',
  intro: 'See the role here. Log in to see the company and apply.',
  filterLabel: 'Choose a department',
  applyLabel: 'Log in to apply',
  loginHref: `${SITE}/login`,
  note: 'Sample jobs.',
  verifiedBold: 'Both sides are checked.',
  verifiedText: ' You verify once with PAN and Aadhaar, and it is a must to apply. Companies are checked by GST, RERA number or company PAN, whichever applies.',
}

export const departments = ['All jobs', 'Sales', 'CRM', 'Marketing and digital', 'Office and operations'] as const

export interface JobListing {
  role: string
  companyPlaceholder: string
  location: string
  experience: string
  department: (typeof departments)[number]
}

export const jobListings: JobListing[] = [
  { role: 'Sales Executive', companyPlaceholder: 'Real Estate company', location: 'Kompally', experience: '1 to 3 years', department: 'Sales' },
  { role: 'Telecaller', companyPlaceholder: 'Builder name here', location: 'Kukatpally', experience: 'Freshers can apply', department: 'Sales' },
  { role: 'Sales Manager', companyPlaceholder: 'A verified company', location: 'Tellapur', experience: '5+ years', department: 'Sales' },
  { role: 'CRM Executive', companyPlaceholder: 'Real Estate company', location: 'Gachibowli', experience: '2 to 4 years', department: 'CRM' },
  { role: 'Digital Marketing Executive', companyPlaceholder: 'Builder name here', location: 'Madhapur', experience: '1 to 3 years', department: 'Marketing and digital' },
  { role: 'Front Office Executive', companyPlaceholder: 'A verified company', location: 'Kompally', experience: 'Freshers can apply', department: 'Office and operations' },
]

export interface JobsProps {
  department: string
  onDepartment: (dept: string) => void
}
