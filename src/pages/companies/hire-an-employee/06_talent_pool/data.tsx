export interface RoleTier {
  className: string
  title: string
  subtitle: string
  background: string
  groups: { label: string; roles: string[] }[]
}

export const talentPoolContent = {
  titleLead: 'FARE ',
  titleAccent: 'Talent Pool',
  intro: 'Curated profiles, from Real Estate employees and freelancers to students and career switchers.',
  bringsTitle: 'What brings them in',
  bringsItems: ['Awareness quizzes', 'Webinars', 'Trainers’ programs', 'Social media and communities'],
  keepsTitle: 'What keeps them here',
  keepsItems: ['1:1 mentoring', 'Sales planners', 'Courses and practice'],
  profileCard: {
    title: 'FARE Profile',
    text: 'Their identity in the industry. The more they practice, the stronger it gets.',
  },
  verifiedCard: {
    title: 'Only verified employers can post',
    text: 'No fake jobs. That is why serious aspirants join FARE.',
  },
  whoLabel: 'Who you can hire',
  moreLabel: 'More Real Estate departments',
  moreDepartments: [
    'Legal and approvals',
    'Site and projects',
    'Accounts and finance',
    'HR and admin',
    'Design and architecture',
    'Facility management',
  ],
}

export const roleTiers: RoleTier[] = [
  {
    className: 'lv3 lv30',
    title: 'Frontline',
    subtitle: 'Entry level and executive roles.',
    background: '#F5F1E6',
    groups: [
      { label: 'Sales and CRM', roles: ['Telecaller', 'Pre-sales Executive', 'Sales Executive', 'CRM Executive'] },
      { label: 'Digital', roles: ['Digital Marketing Executive', 'Ad Executive', 'Social Media Executive', 'Content Creator'] },
    ],
  },
  {
    className: 'lv3 lv31',
    title: 'Managerial',
    subtitle: 'They run a team and its targets.',
    background: '#E3EFEC',
    groups: [
      { label: 'Sales and CRM', roles: ['Sales Team Lead', 'Sales Manager', 'Channel Partner Manager', 'CRM Manager'] },
      { label: 'Digital', roles: ['Performance Marketing Manager', 'Digital Marketing Manager', 'Social Media Manager', 'Content Manager'] },
    ],
  },
  {
    className: 'lv3 lv32',
    title: 'Leadership',
    subtitle: 'They lead the whole department.',
    background: '#FAF3DD',
    groups: [
      { label: 'Sales and CRM', roles: ['Sales Head', 'Channel Sales Head', 'CRM Head', 'Business Head'] },
      { label: 'Digital', roles: ['Marketing Head', 'Digital Head', 'Performance Marketing Head', 'Brand Head'] },
    ],
  },
]
