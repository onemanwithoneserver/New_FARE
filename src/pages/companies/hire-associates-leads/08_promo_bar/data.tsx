import type { RefObject } from 'react'

export const associatesPromoBar = {
  label: 'Hire your next associate',
  titleLead: 'Hire your ',
  titleAccent: 'next associate',
  action: 'Book a demo',
  href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20a%20free%20demo%20on%20hiring%20associates%20and%20leads.',
}

export interface AssociatesPromoBarProps {
  barRef: RefObject<HTMLElement | null>
  visible: boolean
  onClose: () => void
}
