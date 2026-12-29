import { useState } from 'react'
import { useVariant } from '../../../../shared/device'
import type { QuizProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function HireChannelPartnerQuiz() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  return useVariant<QuizProps>({ desktop: Desktop, tablet: Tablet, mobile: Mobile }, { selectedId, onSelect: setSelectedId })
}
