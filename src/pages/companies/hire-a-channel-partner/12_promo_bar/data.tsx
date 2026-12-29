import type { RefObject } from 'react'

export const cpPromoBar = {
  label: 'Big group. Who is really selling?',
  line1: 'Big group.',
  line2: 'Who is really selling?',
  action: 'Book a call',
  href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20want%20to%20book%20a%20call%20about%20channel%20partners%20for%20our%20project.',
}

export interface CpPromoBarProps {
  barRef: RefObject<HTMLElement | null>
  visible: boolean
  onClose: () => void
}
