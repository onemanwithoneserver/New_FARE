import type { CardArtKind } from '../../../../shared/cardArt'
import { SITE } from '../../../../shared/theme'

export const gamesCopy = {
  title: 'Learn by playing',
  intro: 'Real team situations. In Telugu and English.',
  action: 'Log in to play',
  href: `${SITE}/login`,
}

export interface GameCard {
  title: string
  description: string
  tags: string[]
  art: CardArtKind
}

export const games: GameCard[] = [
  {
    title: 'Fix Your Sales Funnel',
    description: 'Find the stage where your team loses customers. Then fix it.',
    tags: ['10 minutes', 'Team leads'],
    art: 'funnel-game',
  },
  {
    title: 'Growth Unlock',
    description: 'A short chat with the FARE Mentor. Leave with a 30-day plan.',
    tags: ['5 minutes', 'Plot agents'],
    art: 'chat',
  },
  {
    title: 'Team Pulse',
    description: 'Place each person in a group. Get a plan for every group.',
    tags: ['8 minutes', 'Team leads and owners'],
    art: 'team-pulse',
  },
]
