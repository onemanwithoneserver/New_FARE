import type { RefObject } from 'react'

export const teamPromoBar = {
  label: 'Every team has a leak. Free demo & trial access',
  line1: 'Every team has a leak.',
  line2: 'Free demo & trial access',
  action: 'Book now',
  href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20a%20free%20demo%20and%20trial%20access%20for%20our%20sales%20team.',
}

export interface TeamPromoBarProps {
  barRef: RefObject<HTMLElement | null>
  visible: boolean
  onClose: () => void
}
