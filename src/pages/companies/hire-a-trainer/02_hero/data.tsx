export const heroContent = {
  eyebrow: 'Hire a Trainer',
  titleLead: 'Get a trainer ',
  titleAccent: 'of your choice',
  introLine1: 'Pick the skill your team needs.',
  introLine2: 'Choose who teaches it.',
  primaryCta: { label: 'Find a trainer', href: '#trainers' },
  secondaryCta: { label: 'Post a requirement', href: '#need' },
  skillPillars: [
    { label: 'Sales & Functional Skills', skillCode: 'SF', href: '#trainers' },
    { label: 'Digital & Content Skills', skillCode: 'DC', href: '#trainers' },
    { label: 'Personal & Leadership Skills', skillCode: 'PL', href: '#trainers' },
  ],
}

export interface TrainerWallItem {
  x: number
  y: number
  variant: 1 | 2 | 3
  baseOpacity: number
  visible?: boolean
}

export const trainerWallCards: TrainerWallItem[] = [
  { x: 0, y: 0, variant: 1, baseOpacity: 0.42 },
  { x: 0, y: 156, variant: 2, baseOpacity: 0.26 },
  { x: 0, y: 312, variant: 3, baseOpacity: 0.42 },
  { x: 0, y: 468, variant: 1, baseOpacity: 0.26 },
  { x: 0, y: 624, variant: 2, baseOpacity: 0.42 },
  { x: 200, y: 78, variant: 2, baseOpacity: 0.42, visible: true },
  { x: 200, y: 234, variant: 1, baseOpacity: 0.42, visible: true },
  { x: 200, y: 390, variant: 3, baseOpacity: 0.26, visible: true },
  { x: 200, y: 546, variant: 1, baseOpacity: 0.42, visible: true },
  { x: 200, y: 702, variant: 2, baseOpacity: 0.26 },
  { x: 400, y: 0, variant: 3, baseOpacity: 0.42, visible: true },
  { x: 400, y: 156, variant: 2, baseOpacity: 0.42, visible: true },
  { x: 400, y: 312, variant: 2, baseOpacity: 0.26, visible: true },
  { x: 400, y: 468, variant: 1, baseOpacity: 0.42, visible: true },
  { x: 400, y: 624, variant: 3, baseOpacity: 0.26, visible: true },
  { x: 600, y: 78, variant: 3, baseOpacity: 0.42, visible: true },
  { x: 600, y: 234, variant: 1, baseOpacity: 0.42, visible: true },
  { x: 600, y: 390, variant: 3, baseOpacity: 0.42, visible: true },
  { x: 600, y: 546, variant: 2, baseOpacity: 0.26, visible: true },
  { x: 600, y: 702, variant: 3, baseOpacity: 0.42 },
  { x: 800, y: 0, variant: 2, baseOpacity: 0.42 },
  { x: 800, y: 156, variant: 1, baseOpacity: 0.26 },
  { x: 800, y: 312, variant: 3, baseOpacity: 0.42 },
  { x: 800, y: 468, variant: 2, baseOpacity: 0.26 },
  { x: 800, y: 624, variant: 1, baseOpacity: 0.42 },
]

export interface HireTrainerHeroProps {
  onSelectSkill?: (skillCode: string) => void
}
