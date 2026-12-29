import type { RefObject } from 'react'

export type HiringProblemId = 'few' | 'wrong' | 'noshows' | 'paper' | 'interview' | 'leaving'

export interface HiringProblem {
  id: HiringProblemId
  title: string
  quote: string
  help: string
}

export const problemsHeader = {
  title: 'Where is your hiring stuck?',
  subtitle: 'Pick the one that took up your week.',
  tapPrompt: 'Tap your problem',
  helpPrefix: 'What helps: ',
}

export const hiringProblems: HiringProblem[] = [
  {
    id: 'few',
    title: 'Few applications',
    quote: '“We posted last week. Hardly anyone applied.”',
    help: 'your job is shown where people practice',
  },
  {
    id: 'wrong',
    title: 'Wrong profiles',
    quote: '“Most of them don’t fit the role.”',
    help: 'Your questions filter them first',
  },
  {
    id: 'noshows',
    title: 'No-shows',
    quote: '“Five confirmed. Two came.”',
    help: 'A video answer, before you block your time',
  },
  {
    id: 'paper',
    title: 'Good on paper',
    quote: '“The resume was better than the person.”',
    help: 'An assessment made for the role',
  },
  {
    id: 'interview',
    title: 'Good in the interview',
    quote: '“They spoke well. Then the first customer came.”',
    help: 'Their skills and Career Wins, before you meet',
  },
  {
    id: 'leaving',
    title: 'Leaving early',
    quote: '“We trained them. They left.”',
    help: 'Learning and guidance after they join',
  },
]

export interface ProblemsProps {
  selected: number
  onSelect: (index: number) => void
  slide: number
  onSlide: (index: number) => void
  paused: boolean
  onTogglePause: () => void
  trackRef: RefObject<HTMLUListElement | null>
}
