import type { CardArtKind } from '../../../../shared/cardArt'
import { SITE } from '../../../../shared/theme'

export const coursesCopy = {
  title: 'Liked the webinar? Go deeper.',
  intro: 'Short courses, made for Hyderabad Real Estate.',
  launchTitle: 'Launching in March 2027',
  ctaLabel: 'Create my free profile',
  ctaHref: `${SITE}/register`,
}

export const previewCards: { art: CardArtKind; titleWidth: string }[] = [
  { art: 'apartments', titleWidth: '74%' },
  { art: 'plots-map', titleWidth: '58%' },
  { art: 'chat', titleWidth: '82%' },
]
