export type ProfileInsideIconId =
  | 'identity'
  | 'homes'
  | 'skills'
  | 'scores'
  | 'sales'
  | 'wins'
  | 'advocacy'
  | 'videos'

export interface ProfileInsideItem {
  id: ProfileInsideIconId
  title: string
  description: string
}

export const profileInsideContent = {
  title: 'What is inside a FARE profile',
  subtitle: 'Stop reading resumes. Start knowing people.',
  windowTitle: 'FARE profile',
  badge: 'Sample',
  imageAlt:
    'A sample FARE profile as a company sees it: Pre-sales Executive for apartments and villas in West Hyderabad, 88 percent match for the job, with buttons to invite to interview or make an offer',
}

export const profileInsideItems: ProfileInsideItem[] = [
  { id: 'identity', title: 'Identity check', description: 'PAN and Aadhaar. A must to apply.' },
  { id: 'homes', title: 'Homes and areas', description: 'What they sell, and where' },
  { id: 'skills', title: 'Skills', description: 'What they know and have done' },
  { id: 'scores', title: 'Practice scores', description: 'Quizzes and mock calls' },
  { id: 'sales', title: 'Sales record', description: 'Self-claimed' },
  { id: 'wins', title: 'Career Wins', description: 'Stories in their own words' },
  { id: 'advocacy', title: 'Advocacy videos', description: 'From buyers and team' },
  { id: 'videos', title: 'Video answers', description: 'To the questions you ask' },
]
