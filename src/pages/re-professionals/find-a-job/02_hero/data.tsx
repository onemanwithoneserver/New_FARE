import { SITE } from '../../../../shared/theme'

export const hero = {
  eyebrow: 'Find a Job',
  headlineLead: 'Your best work is ',
  headlineHighlight: 'not on your resume.',
  intro: 'Showcase it through your FARE Profile. No fake job postings. No fake companies.',
  primaryCta: { label: 'Create my free profile', href: `${SITE}/register` },
  secondaryCta: { label: 'See the jobs', href: '#jobs' },
  earlyNote: 'Join early. Free for the first year.',
}

export const resumePreview = {
  label: 'Your resume',
  role: 'Sales Executive',
  experience: '5 years',
  bars: ['82%', '64%', '74%', '48%'],
}

export const profilePreview = {
  label: 'Your FARE Profile',
  name: 'Sneha Reddy',
  subtitle: 'Sales Executive, 5 years',
  highlights: [
    'Saved a booking on the last day',
    'Won a buyer from another project',
    'A thank-you video from a buyer',
  ],
  badge: 'Identity checked',
}

export interface RoleProfileCard {
  id: string
  roleType: string
  name: string
  subtitle: string
  score: string
  highlights: string[]
  badge: string
  tint: string
}

export const profileCards: RoleProfileCard[] = [
  {
    id: 'sales',
    roleType: 'Sales Profile',
    name: 'Sneha Reddy',
    subtitle: 'Sales Executive, 5 years',
    score: '94% fit',
    highlights: [
      'Saved a booking on the last day',
      'Won a buyer from another project',
      'A thank-you video from a buyer',
    ],
    badge: 'Identity checked',
    tint: '#DFF0EC',
  },
  {
    id: 'presales',
    roleType: 'Pre-Sales Card',
    name: 'Karthik Varma',
    subtitle: 'Pre-Sales Lead, 4 years',
    score: '91% fit',
    highlights: [
      'Converted 38% of cold callbacks',
      'Scheduled 24 verified site visits / mo',
      'Clean daily follow-up tracker',
    ],
    badge: 'Identity checked',
    tint: '#FBF3DB',
  },
  {
    id: 'marketing',
    roleType: 'Digital & Reels',
    name: 'Ananya Rao',
    subtitle: 'Performance & Content, 3 years',
    score: '92% fit',
    highlights: [
      'Cut cost per site visit by 31%',
      '18 project walkthrough reels shipped',
      'Targeted West Hyderabad buyer campaigns',
    ],
    badge: 'Identity checked',
    tint: '#E6F0EC',
  },
  {
    id: 'crm',
    roleType: 'CRM & Handover',
    name: 'Rohan Kulkarni',
    subtitle: 'CRM Manager, 6 years',
    score: '96% fit',
    highlights: [
      '94% on-time milestone collections',
      'Clean agreement & EC documentation log',
      '6 direct family referral bookings',
    ],
    badge: 'Identity checked',
    tint: '#F4F0E5',
  },
]

export const highlightsStrip = [
  {
    title: 'Shape your experience',
    text: 'Turn your years of work into one clear profile.',
  },
  {
    title: 'Reach verified companies',
    text: 'Only checked Real Estate companies post here.',
  },
  {
    title: 'Pitch yourself',
    text: 'See what they need. Show why you fit.',
  },
]
