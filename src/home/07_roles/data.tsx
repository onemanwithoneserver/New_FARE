import { darkGold, green, grey, SITE } from '../shared/theme'

export const title = 'Whatever your role, there is something for you with us'

// Each stair climbs one step: [label, background, text colour]
export const roles = [
  {
    title: 'Employees',
    intro: 'You work for a company.',
    introColor: '#17423D',
    listLabel: 'Your department',
    listLabelColor: green,
    list: 'Pre-sales, Sales, Channel sales, Digital marketing, Branding and content, CRM',
    steps: [
      ['Fresher', '#ECE5D3', green],
      ['Executive', '#5BB7AD', green],
      ['Manager', '#2F7F76', '#FFFFFF'],
      ['Head of department', green, '#FFFFFF'],
    ],
    promise: 'Do well now. Get ready for the next role.',
    link: { label: 'See the employee path', href: `${SITE}/find-a-job`, color: green },
    background: '#E8F2EF',
  },
  {
    title: 'Freelancers and channel partners',
    intro: 'You work for yourself.',
    introColor: grey,
    listLabel: 'Your work',
    listLabelColor: darkGold,
    list: 'Channel partner, Freelance sales, Property consultant, Freelance digital marketing, Content creator',
    steps: [
      ['Starting out', '#B9DDD8', green],
      ['Working independently', '#5BB7AD', green],
      ['Building a team', '#2F7F76', '#FFFFFF'],
      ['Expanding the business', green, '#FFFFFF'],
    ],
    promise: 'Find work. Build a team. Grow your business.',
    link: { label: 'See the freelance path', href: `${SITE}/find-freelance-work`, color: darkGold },
    background: '#F5F1E6',
  },
]
