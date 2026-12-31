export interface IndependenceCard {
  id: 'independent' | 'adds'
  title: string
  bullets: string[]
  footer: string
}

export const independentHeading = 'Your name stays yours'

export const independentCards: IndependenceCard[] = [
  {
    id: 'independent',
    title: 'You stay independent',
    bullets: ['Your brand', 'Your content', 'Your price'],
    footer: 'You decide',
  },
  {
    id: 'adds',
    title: 'FARE just adds to it',
    bullets: ['Practice and planning tools', 'Reports after your session', 'A profile in the Trainer Directory'],
    footer: 'To what you already do',
  },
]
