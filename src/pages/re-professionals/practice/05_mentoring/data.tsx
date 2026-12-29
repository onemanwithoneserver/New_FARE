import { SITE } from '../../../../shared/theme'

export const mentoring = {
  title: 'One mentor. One goal. ',
  highlight: 'Only you on the call.',
  intro: '1:1 mentoring with someone who has done your job.',
  steps: [
    { title: 'Tell us where you are stuck', detail: '4 quick questions' },
    { title: 'Meet your mentor', detail: 'Find the pattern, and the reason behind it' },
    { title: 'Practice the fix', detail: 'On real calls, scored each time' },
    { title: 'Get signed off', detail: 'See where you started, and where you are now' },
  ],
  cta: { label: 'See the mentors', href: `${SITE}/login` },
  imageAlt: 'A mentor and a learner on a video call on FARE',
  areasTitle: 'Pick what you want to improve',
  areas: [
    'Sales pitch',
    'Sales closures',
    'Digital skills',
    'Personal branding',
    'Leadership and team management',
    'Communication and English',
    'Channel partner business',
    'Specialised areas',
  ],
}
