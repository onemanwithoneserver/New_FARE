export const challengesCopy = {
  title: 'Sound familiar?',
  intro: 'Your session went well. Then what happened?',
  tapHeading: 'Tap your challenge',
  calloutLead: 'What if you could ',
  calloutHighlight: 'see it all?',
  calloutAction: 'Book a discovery call',
  calloutHref: '#book',
}

export type ChallengeIconKind = 'dots' | 'pulse' | 'bars' | 'stack' | 'split'

export interface ChallengeItem {
  title: string
  quote: string
  icon: ChallengeIconKind
}

export const challenges: ChallengeItem[] = [
  { title: 'Little implementation', quote: '“They took notes. Then the week got busy.”', icon: 'dots' },
  { title: 'No engagement', quote: '“I hear from them only at the next session.”', icon: 'pulse' },
  { title: 'Hard to prove results', quote: '“The company asks me what has changed.”', icon: 'bars' },
  { title: 'Everything manual', quote: '“Calls, sheets and reminders. All of it is on me.”', icon: 'stack' },
  { title: 'Selling or training', quote: '“Half my time goes into finding people to train.”', icon: 'split' },
]

export interface ChallengesProps {
  active: number
  onActive: (index: number) => void
}
