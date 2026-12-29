import { useState } from 'react'
import { useVariant } from '../../../../shared/device'
import type { LostProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function LostCustomer() {
  const [stage, setStage] = useState(2)
  return useVariant<LostProps>({ desktop: Desktop, tablet: Tablet, mobile: Mobile }, { stage, onStage: setStage })
}
