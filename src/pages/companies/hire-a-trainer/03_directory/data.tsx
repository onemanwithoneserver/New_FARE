import { SITE } from '../../../../shared/theme'

export const directoryCopy = {
  searchRegionLabel: 'Find a trainer',
  searchLabel: 'Search',
  searchPlaceholder: 'Skill or city',
  filtersButton: 'Filters',
  skillLabel: 'Skill',
  segmentLabel: 'Segment',
  modeLabel: 'How they teach',
  languageLabel: 'Language',
  eyebrow: 'FARE Trainer Directory',
  title: 'Find the right trainer for your team',
  intro: 'See what they teach. Get Early Access to see who they are.',
  allTrainersStatus: 'All trainers',
  schedulePrompt: 'New to FARE? ',
  scheduleLabel: 'Schedule a call',
  scheduleHref: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20want%20to%20book%20a%20call%20about%20a%20trainer%20for%20our%20team.',
  verifiedBadge: 'FARE verified',
  ctaLabel: 'Get Early Access',
  ctaHref: `${SITE}/contact-us`,
  missingCardTitle: 'Don’t see the right one?',
  missingCardBody: 'Tell us where your team is stuck. We will find the right trainer for you.',
  missingCardCta: 'Post a requirement',
  missingCardHref: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20need%20a%20trainer.%20Our%20team%20is%20stuck%20at%3A%20',
  footnote: 'Sample trainer profiles',
}

export const skillOptions = [
  { value: '', label: 'All skills' },
  { value: 'SF', label: 'Sales & Functional Skills' },
  { value: 'DC', label: 'Digital & Content Skills' },
  { value: 'PL', label: 'Personal & Leadership Skills' },
]

export const segmentOptions = [
  { value: '', label: 'All segments' },
  { value: 'RESIDENTIAL', label: 'Residential' },
  { value: 'PLOTTED', label: 'Plotted development' },
  { value: 'COMMERCIAL', label: 'Commercial' },
  { value: 'CORPORATE', label: 'Corporate Real Estate' },
]

export const modeOptions = [
  { value: '', label: 'Any way' },
  { value: 'OFFLINE', label: 'In person' },
  { value: 'ONLINE_LIVE', label: 'Online, live' },
  { value: 'BLENDED', label: 'Blended' },
  { value: 'RECORDED', label: 'Recorded' },
]

export const languageOptions = [
  { value: '', label: 'Any language' },
  { value: 'English', label: 'English' },
  { value: 'Telugu', label: 'Telugu' },
  { value: 'Hindi', label: 'Hindi' },
  { value: 'Kannada', label: 'Kannada' },
  { value: 'Marathi', label: 'Marathi' },
  { value: 'Tamil', label: 'Tamil' },
  { value: 'Urdu', label: 'Urdu' },
]

export interface TrainerProfileCard {
  id: string
  portraitIndex: 0 | 1 | 2 | 3 | 4 | 5 | 6
  verified: boolean
  blurredName: string
  role: string
  cityAndExp: string
  city: string
  languagesText: string
  languages: string[]
  blurredSkills: string[]
  skills: string[]
  segments: string[]
  modes: string[]
  ctaAriaLabel: string
}

export const trainerProfiles: TrainerProfileCard[] = [
  {
    id: 'calling-followup',
    portraitIndex: 0,
    verified: true,
    blurredName: 'Trainer name',
    role: 'Calling, Follow-up and Communication Trainer',
    cityAndExp: 'Hyderabad, 11+ years',
    city: 'Hyderabad',
    languagesText: 'Speaks Telugu and English',
    languages: ['Telugu', 'English'],
    blurredSkills: ['Skill one here', 'A second skill area', 'Third skill'],
    skills: ['SF'],
    segments: ['RESIDENTIAL', 'PLOTTED'],
    modes: ['OFFLINE', 'ONLINE_LIVE', 'BLENDED'],
    ctaAriaLabel: 'Get Early Access for this trainer: Calling, Follow-up and Communication Trainer, Hyderabad',
  },
  {
    id: 'sales-leadership',
    portraitIndex: 1,
    verified: true,
    blurredName: 'Full name here',
    role: 'Sales Leadership and Team Performance Trainer',
    cityAndExp: 'Hyderabad, 20+ years',
    city: 'Hyderabad',
    languagesText: 'Speaks English, Telugu and Hindi',
    languages: ['English', 'Telugu', 'Hindi'],
    blurredSkills: ['First skill area', 'Second skill', 'Another skill here'],
    skills: ['PL', 'SF'],
    segments: ['RESIDENTIAL', 'COMMERCIAL', 'CORPORATE'],
    modes: ['OFFLINE', 'BLENDED'],
    ctaAriaLabel: 'Get Early Access for this trainer: Sales Leadership and Team Performance Trainer, Hyderabad',
  },
  {
    id: 'digital-marketing',
    portraitIndex: 2,
    verified: true,
    blurredName: 'Your trainer',
    role: 'Digital Marketing and Lead Generation Trainer',
    cityAndExp: 'Bengaluru, 9+ years',
    city: 'Bengaluru',
    languagesText: 'Speaks English, Telugu and Kannada',
    languages: ['English', 'Telugu', 'Kannada'],
    blurredSkills: ['One skill', 'Second skill area', 'Third skill here'],
    skills: ['DC'],
    segments: ['RESIDENTIAL', 'PLOTTED'],
    modes: ['ONLINE_LIVE', 'BLENDED', 'RECORDED'],
    ctaAriaLabel: 'Get Early Access for this trainer: Digital Marketing and Lead Generation Trainer, Bengaluru',
  },
  {
    id: 'luxury-cx',
    portraitIndex: 3,
    verified: false,
    blurredName: 'Trainer name',
    role: 'Customer Experience and Luxury Sales Trainer',
    cityAndExp: 'Chennai, 14+ years',
    city: 'Chennai',
    languagesText: 'Speaks English and Tamil',
    languages: ['English', 'Tamil'],
    blurredSkills: ['Skill one here', 'A second skill area', 'Third skill'],
    skills: ['PL', 'SF'],
    segments: ['RESIDENTIAL', 'COMMERCIAL'],
    modes: ['OFFLINE', 'ONLINE_LIVE'],
    ctaAriaLabel: 'Get Early Access for this trainer: Customer Experience and Luxury Sales Trainer, Chennai',
  },
  {
    id: 'rera-legal',
    portraitIndex: 4,
    verified: true,
    blurredName: 'Full name here',
    role: 'RERA, Legal Documents and Compliance Trainer',
    cityAndExp: 'Pune, 13+ years',
    city: 'Pune',
    languagesText: 'Speaks English, Hindi and Marathi',
    languages: ['English', 'Hindi', 'Marathi'],
    blurredSkills: ['First skill area', 'Second skill', 'Another skill here'],
    skills: ['SF'],
    segments: ['RESIDENTIAL', 'PLOTTED', 'COMMERCIAL', 'CORPORATE'],
    modes: ['OFFLINE', 'ONLINE_LIVE', 'RECORDED'],
    ctaAriaLabel: 'Get Early Access for this trainer: RERA, Legal Documents and Compliance Trainer, Pune',
  },
  {
    id: 'plotted-sales',
    portraitIndex: 5,
    verified: true,
    blurredName: 'Your trainer',
    role: 'Plotted Development Sales Trainer',
    cityAndExp: 'Hyderabad, 16+ years',
    city: 'Hyderabad',
    languagesText: 'Speaks Telugu, English and Hindi',
    languages: ['Telugu', 'English', 'Hindi'],
    blurredSkills: ['One skill', 'Second skill area', 'Third skill here'],
    skills: ['SF', 'PL'],
    segments: ['PLOTTED'],
    modes: ['OFFLINE', 'BLENDED'],
    ctaAriaLabel: 'Get Early Access for this trainer: Plotted Development Sales Trainer, Hyderabad',
  },
  {
    id: 'commercial-leasing',
    portraitIndex: 6,
    verified: true,
    blurredName: 'Trainer name',
    role: 'Commercial Real Estate and Leasing Trainer',
    cityAndExp: 'Hyderabad, 18+ years',
    city: 'Hyderabad',
    languagesText: 'Speaks English, Hindi and Urdu',
    languages: ['English', 'Hindi', 'Urdu'],
    blurredSkills: ['Skill one here', 'A second skill area', 'Third skill'],
    skills: ['SF', 'PL'],
    segments: ['COMMERCIAL', 'CORPORATE'],
    modes: ['OFFLINE', 'ONLINE_LIVE'],
    ctaAriaLabel: 'Get Early Access for this trainer: Commercial Real Estate and Leasing Trainer, Hyderabad',
  },
]

export interface DirectoryProps {
  query: string
  onQuery: (v: string) => void
  skill: string
  onSkill: (v: string) => void
  segment: string
  onSegment: (v: string) => void
  mode: string
  onMode: (v: string) => void
  lang: string
  onLang: (v: string) => void
  filtersOpen: boolean
  onToggleFilters: () => void
  onReset: () => void
}
