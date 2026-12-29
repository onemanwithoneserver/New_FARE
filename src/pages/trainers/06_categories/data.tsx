import type { RefObject } from 'react'

export interface TrainerCategory {
  title: string
  summary: string
  topics: string[]
}

export const categoriesHeading = {
  lead: 'Who we are ',
  highlight: 'looking for',
}

export const categoriesIntroGrid = 'What do you teach? Click a card to see the areas.'
export const categoriesIntroSlider = 'What do you teach? Swipe, and tap a card to see the areas.'
export const categoriesSeeAreas = 'See areas'

export const trainerCategories: TrainerCategory[] = [
  {
    title: 'Sales Skills',
    summary: 'Help them pitch, follow up and close.',
    topics: ['Pitch', 'Follow-up', 'Site visit', 'Objection handling', 'Negotiation', 'Closing'],
  },
  {
    title: 'Market and Regulatory',
    summary: 'Help them answer with facts.',
    topics: ['Location', 'Project knowledge', 'Market updates', 'Approvals', 'RERA'],
  },
  {
    title: 'Buyer Personas and Advisory',
    summary: 'Help them read the buyer.',
    topics: ['Buyer types', 'Needs analysis', 'Investment advisory', 'Portfolio guidance'],
  },
  {
    title: 'Digital Skills',
    summary: 'Help them bring their own leads.',
    topics: ['Performance marketing', 'Content creation', 'Personal branding', 'Lead automation', 'AI'],
  },
  {
    title: 'Functional Skills',
    summary: 'For one department.',
    topics: ['Pre-sales', 'Channel sales', 'CRM', 'Customer relations'],
  },
  {
    title: 'Cross-functional Skills',
    summary: 'Useful to every department.',
    topics: ['Legal documents', 'Finance and home loans', 'Vastu'],
  },
  {
    title: 'Communication and Language',
    summary: 'Help them speak clearly.',
    topics: ['English', 'Telugu', 'Hindi', 'Phone manners', 'Presentation'],
  },
  {
    title: 'Interpersonal Skills',
    summary: 'Help them build trust.',
    topics: ['Listening', 'Relationship building', 'Confidence', 'Mindset'],
  },
  {
    title: 'Leadership',
    summary: 'Help them lead a team.',
    topics: ['Hiring', 'Coaching', 'Team reviews', 'Target planning'],
  },
  {
    title: 'Channel Partner Path',
    summary: 'Help channel partners grow.',
    topics: ['Getting started', 'Finding clients', 'Building a CP team', 'Growing the business'],
  },
]

export const categoriesRequest = {
  title: 'Don’t see your expertise?',
  text: 'Tell us what you teach.',
  action: 'Reach us',
  href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20am%20a%20trainer.%20I%20teach%3A%20',
}

export const segmentsStrip = {
  title: 'Which segments do you know?',
  items: ['Residential', 'Plotted development', 'Commercial', 'Fractional and REITs', 'Agriculture and bulk land'],
}

export interface CategoriesProps {
  flips: Record<number, boolean>
  onFlip: (index: number) => void
  areaRef: RefObject<HTMLUListElement | null>
  slide: number
  onSlide: (index: number) => void
}
