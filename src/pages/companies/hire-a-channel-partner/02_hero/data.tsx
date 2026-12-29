export interface NetworkNode {
  x: number
  y: number
  r: number
  opacity: number
  active?: boolean
}

export const heroContent = {
  eyebrow: 'Hire a Channel Partner',
  titleLead: 'Find new channel partners. ',
  titleAccent: 'Wake up the silent ones.',
  intro: 'One quiz on your project does both. You see who is ready to sell.',
  primaryCta: { label: 'Schedule a call', href: '#book' },
  secondaryCta: { label: 'Try a question', href: '#quiz' },
  jumpCards: [
    {
      label: 'I need new channel partners',
      quote: '“We need more people selling this project.”',
      action: 'See how they reach you',
      href: '#new',
    },
    {
      label: 'My channel partners are silent',
      quote: '“Big group. Only a few bring buyers.”',
      action: 'See who is ready',
      href: '#ready',
    },
    {
      label: 'They pitch it their own way',
      quote: '“Everyone explains our project differently.”',
      action: 'See the project course',
      href: '#course',
    },
  ],
}

export const networkNodes: NetworkNode[] = [
  { x: 685, y: 440, r: 39.4, opacity: 0.31 },
  { x: 602, y: 573, r: 39.4, opacity: 1, active: true },
  { x: 438, y: 573, r: 39.4, opacity: 0.28 },
  { x: 355, y: 440, r: 39.4, opacity: 0.35 },
  { x: 437, y: 307, r: 39.4, opacity: 1, active: true },
  { x: 602, y: 307, r: 39.4, opacity: 0.29 },
  { x: 807, y: 537, r: 36.7, opacity: 1, active: true },
  { x: 704, y: 666, r: 36.7, opacity: 0.27 },
  { x: 544, y: 723, r: 36.7, opacity: 0.35 },
  { x: 376, y: 690, r: 36.7, opacity: 1, active: true },
  { x: 253, y: 578, r: 36.7, opacity: 0.48 },
  { x: 216, y: 422, r: 36.7, opacity: 0.45 },
  { x: 275, y: 272, r: 36.7, opacity: 0.44 },
  { x: 411, y: 175, r: 36.7, opacity: 0.31 },
  { x: 583, y: 162, r: 36.7, opacity: 1, active: true },
  { x: 734, y: 238, r: 36.7, opacity: 0.38 },
  { x: 818, y: 378, r: 36.7, opacity: 0.32 },
  { x: 864, y: 710, r: 34, opacity: 0.29 },
  { x: 727, y: 812, r: 34, opacity: 0.28 },
  { x: 558, y: 857, r: 34, opacity: 0.3 },
  { x: 384, y: 839, r: 34, opacity: 0.48 },
  { x: 230, y: 760, r: 34, opacity: 0.46 },
  { x: 120, y: 633, r: 34, opacity: 1, active: true },
  { x: 72, y: 476, r: 34, opacity: 0.45 },
  { x: 91, y: 313, r: 34, opacity: 0.45 },
  { x: 176, y: 170, r: 34, opacity: 0.3 },
  { x: 313, y: 68, r: 34, opacity: 0.33 },
  { x: 482, y: 23, r: 34, opacity: 0.41 },
  { x: 656, y: 41, r: 34, opacity: 1, active: true },
  { x: 810, y: 120, r: 34, opacity: 0.43 },
]
