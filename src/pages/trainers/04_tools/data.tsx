export const toolsCopy = {
  title: 'After your session, see everything that happens next',
  banner: 'You, the trainer, at every step',
  caption: 'FARE screens, with sample data',
}

export const toolColumns = [
  {
    key: 'practice' as const,
    title: 'See their practice',
    subtitle: 'Who is practicing',
    text: 'Know where they lose the customer.',
    tags: ['Mock scenarios', 'Quizzes', 'Call reviews'],
    imageAlt: 'A call transcript in the FARE app, with a note on what to fix',
  },
  {
    key: 'implementation' as const,
    title: 'Follow their implementation',
    subtitle: 'Planned and done',
    text: 'See what was planned, and what was actually done.',
    tags: ['Sales planner', 'Habit builder'],
    plannerTitle: 'Sales planner',
    plannerScore: '4 of 5 days',
    days: [
      { label: 'Mon', done: true },
      { label: 'Tue', done: true },
      { label: 'Wed', done: true },
      { label: 'Thu', done: false },
      { label: 'Fri', done: true },
    ],
  },
  {
    key: 'step-in' as const,
    title: 'Know where to step in',
    subtitle: 'Who needs your help',
    text: 'Give your time to the people who need it most.',
    tags: ['Reports'],
    batchTitle: 'Your batch',
    rows: [
      { name: 'Executive 1', status: 'On track', warn: false },
      { name: 'Executive 2', status: 'Needs help', warn: true },
    ],
  },
]
