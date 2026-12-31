export const nextStepCopy = {
  lead: 'Wherever you are, ',
  highlight: 'there is a next step',
  stageLabel: 'Five stages in Real Estate training. Click any stage to see what comes next.',
  seeSteps: 'See steps',
  showStages: 'Show stages',
  flipCue: 'See your step',
  flipBack: 'Flip back',
}

export interface TrainerStage {
  title: string
  text: string
  tone: 'cream' | 'mint' | 'sage' | 'gold'
  nextSteps: string[]
}

export const trainerStages: TrainerStage[] = [
  {
    title: 'Top performer or content creator',
    text: 'Turn what you know into training.',
    tone: 'cream',
    nextSteps: ['Turn field experience into modules', 'Add guided practice drills', 'Launch your first batch'],
  },
  {
    title: 'From another industry',
    text: 'Bring your skill to Real Estate.',
    tone: 'cream',
    nextSteps: ['Map coaching to buyer conversations', 'Add local property context', 'Run site and call simulations'],
  },
  {
    title: 'New trainer',
    text: 'Build your name in Real Estate.',
    tone: 'mint',
    nextSteps: ['Assign structured post-session practice', 'Track who is implementing', 'Build measurable batch outcomes'],
  },
  {
    title: 'Veteran trainer',
    text: 'Take your expertise further.',
    tone: 'sage',
    nextSteps: ['Spot closing blockers early', 'Reinforce sessions after class ends', 'Scale feedback across batches'],
  },
  {
    title: 'Training institute',
    text: 'Add practice to your programs.',
    tone: 'gold',
    nextSteps: ['Embed daily call practice', 'Monitor every trainee cohort', 'Showcase placement readiness'],
  },
]

export const stageCallout = {
  title: 'Ready to move to the next step?',
  text: 'Tell us your stage and walk through the FARE trainer tools.',
  action: 'Book a discovery call',
  href: '#book',
}
