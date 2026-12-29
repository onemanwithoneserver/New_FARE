import { useState } from 'react'
import { useVariant } from '../../../../shared/device'
import type { JobsProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function FindAJobListings() {
  const [department, setDepartment] = useState('All jobs')
  return useVariant<JobsProps>({ desktop: Desktop, tablet: Tablet, mobile: Mobile }, { department, onDepartment: setDepartment })
}
