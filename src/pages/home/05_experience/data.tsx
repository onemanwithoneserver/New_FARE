import type { RefObject } from 'react'

export const heading = { lead: 'What you will ', highlight: 'experience with us' }
export const introGrid = 'Ten areas of Real Estate. Click a card to see what is inside.'
export const introSlider = 'Ten areas of Real Estate. Swipe, and tap a card to see what is inside.'
export const seeAreas = 'See areas'

export const request = {
  title: 'Need anything specific?',
  text: 'Tell us what you want to learn.',
  action: 'Reach us',
  href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20want%20to%20learn%20about%3A%20',
}

const cream = '#F4F0E5'
const mint = '#EEF5F2'

export interface Area {
  title: string
  summary: string
  background: string
  topics: string[]
}

export const areas: Area[] = [
  { title: 'Sales Skills', summary: 'Handle price talks, follow-ups and closings.', background: cream, topics: ['Pitch', 'Follow-up', 'Site visit', 'Objection handling', 'Negotiation', 'Closing'] },
  { title: 'Market and Regulatory', summary: 'Answer customer questions with facts.', background: mint, topics: ['Location', 'Project knowledge', 'Market updates', 'Approvals', 'RERA'] },
  { title: 'Buyer Personas and Advisory', summary: 'Know who is in front of you and what they need.', background: cream, topics: ['Buyer types', 'Needs analysis', 'Investment advisory', 'Portfolio guidance'] },
  { title: 'Digital Skills', summary: 'Bring your own leads and build your name.', background: mint, topics: ['Performance marketing', 'Content creation', 'Personal branding', 'Lead automation', 'AI'] },
  { title: 'Functional Skills', summary: 'Get better at your own role.', background: cream, topics: ['Pre-sales', 'Channel sales', 'CRM', 'Customer relations'] },
  { title: 'Cross-functional Skills', summary: 'Explain more than your own subject.', background: cream, topics: ['Legal documents', 'Finance and home loans', 'Vastu'] },
  { title: 'Communication and Language', summary: 'Speak clearly, in the customer’s language.', background: mint, topics: ['English', 'Telugu', 'Hindi', 'Phone manners', 'Presentation'] },
  { title: 'Interpersonal Skills', summary: 'Build trust with customers and your team.', background: cream, topics: ['Listening', 'Relationship building', 'Confidence', 'Mindset'] },
  { title: 'Leadership', summary: 'Move from doing it yourself to leading a team.', background: mint, topics: ['Hiring', 'Coaching', 'Team reviews', 'Target planning'] },
  { title: 'Channel Partner Path', summary: 'Grow from your first client to your own CP team.', background: cream, topics: ['Getting started', 'Finding clients', 'Building a CP team', 'Growing the business'] },
]

export interface ExperienceProps {
  flips: Record<number, boolean>
  bulkFlip: boolean
  allFlipped: boolean
  onFlip: (index: number) => void
  onToggleAll: () => void
  areaRef: RefObject<HTMLUListElement | null>
  slide: number
  onSlide: (position: number) => void
}
