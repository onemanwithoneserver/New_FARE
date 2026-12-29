import type { Ref } from 'react'
import { SITE } from '../../../../shared/theme'

export const quizBar = {
  label: '2026 Hyd Market at a glance 3 Mins FREE Quiz',
  title: '2026 Hyd Market at a glance',
  subtitle: '3 Mins FREE Quiz',
  action: 'Take the quiz',
  href: `${SITE}/recap-quiz`,
}

export interface QuizBarProps {
  barRef: Ref<HTMLElement>
  visible: boolean
  onClose: () => void
}
