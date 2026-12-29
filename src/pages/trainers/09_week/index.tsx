import { useState } from 'react'
import { useVariant } from '../../../shared/device'
import type { BandKey, WeekProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function TrainersWeek() {
  const [active, setActive] = useState<Record<BandKey, boolean>>({
    peak: true,
    nonPeak: false,
    off: false,
  })

  return useVariant<WeekProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    {
      active,
      onToggle: (key) => setActive((prev) => ({ ...prev, [key]: !prev[key] })),
    },
  )
}
