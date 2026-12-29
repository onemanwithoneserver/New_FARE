import { SITE } from '../../../shared/theme'

export const pathsCopy = {
  title: 'Know what you want?',
  intro: 'Go straight to your page.',
}

export const pathGroups = [
  {
    title: 'For RE Professionals',
    background: '#FAF3DD',
    links: [
      { label: 'Find a Job', href: `${SITE}/find-a-job` },
      { label: 'Find Freelance Work', href: `${SITE}/find-freelance-work` },
      { label: 'Practice', href: `${SITE}/practice` },
      { label: 'Learn', href: `${SITE}/learn` },
    ],
  },
  {
    title: 'For Companies',
    background: '#E3EFEC',
    links: [
      { label: 'Hire an Employee', href: `${SITE}/hire-an-employee` },
      { label: 'Hire a Channel Partner', href: `${SITE}/hire-a-channel-partner` },
      { label: 'Hire a Trainer', href: `${SITE}/hire-a-trainer` },
      { label: 'Improve Team Performance', href: `${SITE}/improve-team-performance` },
    ],
  },
  {
    title: 'For Plotted Development',
    background: '#EEF5F2',
    links: [{ label: 'Hire Associates & Leads', href: `${SITE}/hire-associates-leads` }],
  },
  {
    title: 'For Trainers',
    background: '#F5F1E6',
    links: [{ label: 'Train with FARE', href: `${SITE}/trainers` }],
  },
]
