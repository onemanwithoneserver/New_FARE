import type { Ref } from 'react'
import { SITE } from '../../../../shared/theme'

export const promoBar = {
  label: 'Work near you. Is your profile ready?',
  title: 'Work near you.',
  subtitle: 'Is your profile ready?',
  action: 'Create it',
  href: `${SITE}/register`,
}

export interface PromoBarProps {
  barRef: Ref<HTMLElement>
  visible: boolean
  onClose: () => void
}
