import type { RefObject } from 'react'

export const trainersPromoBar = {
  label: '2X your revenue now',
  highlight: '2X',
  titleRest: ' your revenue now',
  action: 'Book a demo',
  href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20am%20a%20trainer.%20I%20want%20to%20book%20a%20demo.',
}

export interface TrainersPromoBarProps {
  barRef: RefObject<HTMLElement | null>
  visible: boolean
  onClose: () => void
}
