import { useState } from 'react'
import { useVariant } from '../../../shared/device'
import type { ChallengesProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function TrainersChallenges() {
  const [active, setActive] = useState(0)
  return useVariant<ChallengesProps>({ desktop: Desktop, tablet: Tablet, mobile: Mobile }, { active, onActive: setActive })
}
