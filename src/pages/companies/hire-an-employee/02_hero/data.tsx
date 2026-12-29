export const heroContent = {
  eyebrow: 'Hire an Employee',
  line1: 'No mismatch. ',
  line2: 'No fake profiles. ',
  highlightLead: 'Identity verified ',
  highlightNoWrap: 'job applicants.',
  intro: 'Find, screen, evaluate and shortlist, all in one place. The primary identity check is already done.',
  primaryCta: { label: 'Schedule a call', href: '#book' },
  secondaryCta: { label: 'Where is your hiring stuck?', href: '#stuck' },
  imageAlt: 'The applicant list in FARE: candidate, job, stage and match score',
  caption: 'The applicant list your HR sees on FARE. Names and scores are samples.',
}

export interface InfiniteCandidateCard {
  name: string
  role: string
  exp: string
  match: string
  area: string
}

export const candidateLaneA: InfiniteCandidateCard[] = [
  { name: 'Sneha Reddy', role: 'Sales Executive', exp: '5 yrs · Villas & Plots', match: '94%', area: 'Gachibowli' },
  { name: 'Karthik Varma', role: 'Pre-Sales Lead', exp: '4 yrs · Inbound & CRM', match: '91%', area: 'Kompally' },
  { name: 'Pooja Nair', role: 'Channel Sales', exp: '6 yrs · High-rise', match: '96%', area: 'Tellapur' },
  { name: 'Arjun Menon', role: 'CRM Executive', exp: '3 yrs · Handover & EC', match: '89%', area: 'Miyapur' },
]

export const candidateLaneB: InfiniteCandidateCard[] = [
  { name: 'Divya Sharma', role: 'Digital Marketing', exp: '4 yrs · Performance Ads', match: '93%', area: 'Kokapet' },
  { name: 'Nikhil Rao', role: 'Site Visit Head', exp: '5 yrs · Open Plots', match: '95%', area: 'Shamshabad' },
  { name: 'Ananya Deshmukh', role: 'Content & Reels', exp: '3 yrs · Project Walks', match: '90%', area: 'Adibatla' },
  { name: 'Siddharth Verma', role: 'Cluster Lead', exp: '7 yrs · West Corridor', match: '97%', area: 'Narsingi' },
]
