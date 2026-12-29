export interface FunnelStage {
  name: string
  headerBg: string
  headerColor: string
  candidates: { name: string; role: string }[]
}

export const quickPostHeader = {
  eyebrow: 'Quick posting',
  title: 'Don’t write the job. Just pick it.',
  subtitle: 'Change what you want, and post.',
  step1: {
    number: '1',
    title: 'Ready-made role templates',
    subtitle: 'Tap the role you are hiring for.',
    desktopAlt:
      'Ready job templates in FARE: Sales Executive for apartments and villas, Relationship Manager, Telecaller, Digital Marketing Executive, Channel Partner Manager and CRM Executive',
    mobileAlt: 'Ready job templates in FARE',
  },
  step2: {
    number: '2',
    title: 'Pre-filled job description',
    subtitle: 'Written for the Hyderabad market.',
    alt: 'A pre-filled job description for a Sales Executive, with two questions from FARE ready to add',
  },
  otherRolePrompt: 'Hiring for something else? ',
  otherRoleLink: 'Tell us on WhatsApp',
  otherRoleHref: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20to%20hire%3A%20',
  step3: {
    number: '3',
    title: 'Recruitment funnel management',
    subtitle: 'Every candidate, from applied to hired, in one place. Sample names shown.',
  },
}

export const funnelStages: FunnelStage[] = [
  {
    name: 'Applied',
    headerBg: '#0A3D37',
    headerColor: '#FFFFFF',
    candidates: [
      { name: 'Naveen Kumar', role: 'Telecaller' },
      { name: 'Kiran Rao', role: 'Sales Executive' },
      { name: 'Divya M', role: 'CRM Executive' },
    ],
  },
  {
    name: 'Shortlisted',
    headerBg: '#2F7F76',
    headerColor: '#FFFFFF',
    candidates: [
      { name: 'Sravani Patel', role: 'Telecaller' },
      { name: 'Anusha Reddy', role: 'Sales Executive' },
    ],
  },
  {
    name: 'Interview',
    headerBg: '#5BB7AD',
    headerColor: '#0A3D37',
    candidates: [
      { name: 'Rahul Varma', role: 'CRM Executive' },
      { name: 'Swathi N', role: 'Pre-sales Executive' },
    ],
  },
  {
    name: 'Offered',
    headerBg: '#B9DDD8',
    headerColor: '#0A3D37',
    candidates: [{ name: 'Meghana S', role: 'Digital Marketing Executive' }],
  },
  {
    name: 'Hired',
    headerBg: '#F3E3B0',
    headerColor: '#0A3D37',
    candidates: [{ name: 'Imran Khan', role: 'Sales Executive' }],
  },
]
