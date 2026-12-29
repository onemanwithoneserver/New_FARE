import type { Ref } from 'react'
import { SITE } from '../../../../shared/theme'

export const promoBar = {
  label: 'Create your FARE Profile Rs.1,999/- FREE. Limited time offer',
  title: 'Create your FARE Profile',
  struckPrice: 'Rs.1,999/-',
  subtitle: ' FREE. Limited time offer',
  action: 'Register',
  href: `${SITE}/register`,
}

export interface PromoBarProps {
  barRef: Ref<HTMLElement>
  visible: boolean
  onClose: () => void
}
