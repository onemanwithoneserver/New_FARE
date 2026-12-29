import { SITE, WHATSAPP_CALL } from '../../../../shared/theme'

export const eyebrow = 'For companies'
export const title = 'Where is your team stuck?'
export const intro = 'Hiring or performance. FARE works on both.'

export const offers = [
  {
    label: 'Team expansion',
    title: 'I need the right people',
    text: 'Verified candidates. No fake profiles.',
    textColor: '#3B3410',
    background: '#FBF3DB',
    links: [
      { label: 'Hire an Employee', text: 'Find people who practice.', href: `${SITE}/hire-an-employee` },
      { label: 'Hire a Channel Partner', text: 'Find CPs who know your project.', href: `${SITE}/hire-a-channel-partner` },
      { label: 'Hire a Trainer', text: 'Choose the right one for your team.', href: `${SITE}/hire-a-trainer` },
    ],
    points: [],
  },
  {
    label: 'Team development',
    title: 'I need better results from my team',
    text: 'One learning app for your whole team.',
    textColor: '#17423D',
    background: '#E8F2EF',
    links: [{ label: 'Improve Team Performance', text: 'Courses, call reviews and sales planner for your team.', href: `${SITE}/improve-team-performance` }],
    points: ['One project pitch across the team', 'A sharper sales pitch', 'Find the gaps, then fix them'],
  },
]

export const closing = {
  text: 'Hire better. Perform better.',
  call: { label: 'Book a call', href: WHATSAPP_CALL },
  path: { label: 'See the company path', href: `${SITE}/re-companies` },
}
