export interface AdvantageCard {
  id: 'discover' | 'know' | 'shortlist'
  title: string
  body: string
  background: string
  bodyColor: string
  imageAlt: string
}

export const advantageHeader = {
  eyebrow: 'The FARE advantage',
  title: 'Save your time. Meet better people.',
}

export const advantageCards: AdvantageCard[] = [
  {
    id: 'discover',
    title: 'Discover better',
    body: 'Your job sits beside the quizzes, courses and lessons people practice with. Someone who never saw your post on a job site can find it here.',
    background: '#F0F5F2',
    bodyColor: '#4A4C55',
    imageAlt: 'A job as a candidate sees it on FARE',
  },
  {
    id: 'know',
    title: 'Know better',
    body: 'See what a resume can’t show you: their self-claimed sales numbers, skill expertise, domain knowledge and what they have handled before.',
    background: '#E8F2EF',
    bodyColor: '#17423D',
    imageAlt: 'A candidate’s self-reported track record and skill levels on a FARE profile',
  },
  {
    id: 'shortlist',
    title: 'Shortlist better',
    body: 'Their answers are checked against what your job needs. You start with the ones who fit.',
    background: '#FAF3DD',
    bodyColor: '#3B3410',
    imageAlt: 'A candidate’s answers checked against the job’s needs',
  },
]
