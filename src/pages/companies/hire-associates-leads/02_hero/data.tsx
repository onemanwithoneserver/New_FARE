export const heroContent = {
  eyebrow: 'Hire Associates & Leads',
  eyebrowSub: 'FARE Talent Pool, for open plot companies',
  titleLead: 'Your next top seller is ',
  titleAccent: 'already being trained.',
  intro: 'Stop running behind agents who leave in a month. Hire people who are trained, groomed and verified. Directly.',
  primaryCta: {
    label: 'Book a free demo',
    href: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20a%20free%20demo%20on%20hiring%20associates%20and%20leads.',
  },
  secondaryCta: { label: 'See the profiles', href: '#profiles' },
  legendActive: 'Still active',
  legendLeft: 'Left',
  familiarLabel: 'Sound familiar?',
  familiarItems: [
    { title: 'Agents leaving?', body: 'Freelancers drop out within weeks of joining.' },
    { title: 'Not getting the right profiles?', body: 'Very few of them fit plot sales.' },
    { title: 'Training from zero?', body: 'Sales basics to plot knowledge, your leaders teach it all.' },
  ],
}

export interface TreeNode {
  cx: number
  cy: number
  r: number
  active: boolean
}

export const treeNodes: TreeNode[] = [
  { cx: 310, cy: 54, r: 44, active: true },
  { cx: 105, cy: 240, r: 36, active: false },
  { cx: 39, cy: 408, r: 26, active: false },
  { cx: 105, cy: 408, r: 26, active: false },
  { cx: 171, cy: 408, r: 26, active: false },
  { cx: 310, cy: 240, r: 36, active: true },
  { cx: 244, cy: 408, r: 26, active: true },
  { cx: 310, cy: 408, r: 26, active: false },
  { cx: 376, cy: 408, r: 26, active: true },
  { cx: 515, cy: 240, r: 36, active: false },
  { cx: 449, cy: 408, r: 26, active: false },
  { cx: 515, cy: 408, r: 26, active: false },
  { cx: 581, cy: 408, r: 26, active: false },
]

export const treeBranches = [
  { d: 'M105 276V329H105V382', active: false },
  { d: 'M105 276V329H171V382', active: false },
  { d: 'M105 276V329H39V382', active: false },
  { d: 'M310 276V329H310V382', active: false },
  { d: 'M310 96V150H105V204', active: false },
  { d: 'M310 96V150H515V204', active: false },
  { d: 'M515 276V329H449V382', active: false },
  { d: 'M515 276V329H515V382', active: false },
  { d: 'M515 276V329H581V382', active: false },
  { d: 'M310 276V329H244V382', active: true },
  { d: 'M310 276V329H376V382', active: true },
  { d: 'M310 96V150H310V204', active: true },
]
