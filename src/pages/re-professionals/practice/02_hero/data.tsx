import { SITE } from '../../../../shared/theme'

export const hero = {
  eyebrow: 'Practice',
  headlineLead: 'Practice the call ',
  headlineHighlight: 'before the real one.',
  intro: 'Quizzes, games, 1:1 mentoring and call reviews, made for Hyderabad Real Estate.',
  cta: { label: 'Start with a free quiz', href: `${SITE}/recap-quiz` },
  durationNote: '10 questions. 3 minutes.',
}

export const mockCall = {
  messages: [
    { side: 'buyer' as const, text: 'Your price is higher than the next project.' },
    { side: 'agent' as const, text: 'Yes. Shall I show you what you get for the difference?' },
    { side: 'buyer' as const, text: 'Okay. Show me.' },
  ],
  feedbackTitle: 'Good. You didn’t argue.',
  feedbackNote: 'Next time, ask about the family first.',
  score: '78',
  caption: 'Sample mock call',
}

export const jumpLinks = [
  { title: 'Quizzes', subtitle: 'A new one every week', href: '#quizzes' },
  { title: 'Games', subtitle: 'Learn by playing', href: '#games' },
  { title: '1:1 Mentoring', subtitle: 'One goal, one mentor', href: '#mentoring' },
  { title: 'Call reviews', subtitle: 'Hear your call again', href: '#reviews' },
]
