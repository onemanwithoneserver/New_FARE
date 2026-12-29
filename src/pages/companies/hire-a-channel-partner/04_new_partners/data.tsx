export interface MatchStep {
  number: string
  title: string
  bg: string
  badgeBg: string
  badgeColor: string
  borderColor: string
  items: string[]
}

export const newPartnersContent = {
  eyebrow: 'New channel partners',
  title: 'They come to FARE. We match them to your project.',
  subtitle: 'You don’t search, and you don’t cold call.',
  steps: [
    {
      number: '1',
      title: 'They come to FARE',
      bg: '#F0F5F2',
      badgeBg: '#F3E3B0',
      badgeColor: '#0B3B36',
      borderColor: 'rgba(11, 59, 54, 0.18)',
      items: ['Awareness quizzes', 'Webinars', 'Trainers’ programs', 'Social media and communities'],
    },
    {
      number: '2',
      title: 'We match them to your project',
      bg: '#E3EFEC',
      badgeBg: '#0B3B36',
      badgeColor: '#E3C35A',
      borderColor: 'rgba(11, 59, 54, 0.3)',
      items: ['Areas they know', 'Homes they sell', 'Buyers they handle'],
    },
    {
      number: '3',
      title: 'You choose',
      bg: '#FAF3DD',
      badgeBg: '#0B3B36',
      badgeColor: '#E3C35A',
      borderColor: 'rgba(11, 59, 54, 0.3)',
      items: ['They take your quiz', 'You see their profile and score', 'You say yes or no'],
    },
  ] satisfies MatchStep[],
  verifiedLead: 'Identity verified. ',
  verifiedRest: 'PAN and Aadhaar check is a must for every channel partner.',
}
