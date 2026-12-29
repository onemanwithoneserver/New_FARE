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

export interface WallCard {
  x: number
  y: number
  opacity: number
  verified?: boolean
  headR: number
  line1: number
  line2: number
}

const cols = [0, 122, 244, 366, 488, 610, 732, 854]
const verifiedCoords = new Set(['122,375', '244,150', '366,525', '488,300', '732,150', '732,450'])

export const profileWallCards: WallCard[] = cols.flatMap((x, ci) =>
  Array.from({ length: 7 }, (_, ri) => {
    const y = ri * 150 + (ci % 2 === 1 ? -75 : 0)
    const verified = verifiedCoords.has(`${x},${y}`)
    const seed = (ci * 7 + ri * 13) % 10
    return {
      x,
      y,
      opacity: verified ? 1 : 0.22 + (seed % 5) * 0.06,
      verified,
      headR: 13 + (seed % 3),
      line1: 46 + (seed % 5) * 4,
      line2: 26 + (seed % 4) * 4,
    }
  }),
)
