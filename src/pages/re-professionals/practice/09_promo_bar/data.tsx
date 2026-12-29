import type { Ref } from 'react'
import { SITE } from '../../../../shared/theme'

export const promoBar = {
  label: '“Your price is too high.” Now what?',
  title: '“Your price is too high.”',
  subtitle: 'Now what?',
  action: 'Try a quiz',
  href: `${SITE}/recap-quiz`,
}

export interface PromoBarProps {
  barRef: Ref<HTMLElement>
  visible: boolean
  onClose: () => void
}
