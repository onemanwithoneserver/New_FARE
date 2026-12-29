export interface AssociateProfileCard {
  title: string
  subtitle: string
  bg: string
  mutedColor: string
  borderColor: string
  bring: string[]
  gain: string
  trainedIn: string
}

export const profilesContent = {
  title: '4 key profiles, each with its own strength.',
  subtitle: 'What each one brings, and what your project gains.',
  bringLabel: 'They bring',
  gainLabel: 'You gain',
  trainedPrefix: 'Trained in: ',
  cards: [
    {
      title: 'Existing Plot Agents',
      subtitle: 'Sales from day one.',
      bg: '#FBF3DB',
      mutedColor: '#3B3410',
      borderColor: 'rgba(11, 59, 54, 0.3)',
      bring: ['Buyers they already know', 'Site visit and closing experience'],
      gain: 'Closers and team leads for your project',
      trainedIn: 'Team Building Program',
    },
    {
      title: 'Residential CPs & Bank DSAs',
      subtitle: 'Ready lead flow.',
      bg: '#E3EFEC',
      mutedColor: '#17423D',
      borderColor: 'rgba(11, 59, 54, 0.3)',
      bring: ['Home buyers and loan customers', 'Trust they have already earned'],
      gain: 'Hot leads from outside your own network',
      trainedIn: 'Plot Sales Income Mastery',
    },
    {
      title: 'Freshers & Career Switchers',
      subtitle: 'Fresh energy, long run.',
      bg: '#EEF5F2',
      mutedColor: '#17423D',
      borderColor: 'rgba(11, 59, 54, 0.24)',
      bring: ['A new circle of family and friends', 'No old habits to undo'],
      gain: 'A team you can shape your way',
      trainedIn: 'RE Launch Pad: Open Plots',
    },
    {
      title: 'Digital Experts',
      subtitle: 'Leads and content.',
      bg: '#F4F0E5',
      mutedColor: '#3F484A',
      borderColor: 'rgba(11, 59, 54, 0.24)',
      bring: ['Ads, reels and site videos', 'Automated lead follow-up'],
      gain: 'Fresh enquiries for your team to call',
      trainedIn: 'Plotted Development Fundamentals',
    },
  ] satisfies AssociateProfileCard[],
}
