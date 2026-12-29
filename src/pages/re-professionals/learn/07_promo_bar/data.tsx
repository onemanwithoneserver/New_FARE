import type { Ref } from 'react'
import { SITE } from '../../../../shared/theme'

export const promoBar = {
  label: 'What does your senior know that you don’t?',
  title: 'What does your senior know',
  subtitle: 'that you don’t?',
  action: 'Find out',
  href: `${SITE}/register`,
}

export interface PromoBarProps {
  barRef: Ref<HTMLElement>
  visible: boolean
  onClose: () => void
}
