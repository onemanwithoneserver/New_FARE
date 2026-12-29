import type { RefObject } from 'react'

export const employeePromoBar = {
  label: 'Post your first job',
  titleLead: 'Post your ',
  titleAccent: 'first job',
  action: 'Book free demo',
  href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20to%20hire%20employees.%20Please%20book%20a%20free%20demo.',
}

export interface EmployeePromoBarProps {
  barRef: RefObject<HTMLElement | null>
  visible: boolean
  onClose: () => void
}
