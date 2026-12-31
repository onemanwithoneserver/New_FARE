export type BandKey = 'peak' | 'nonPeak' | 'off'

export interface WeekBand {
  key: BandKey
  title: string
  subtitle: string
  description: string
  swatch: string
  cellColor: string
}

export const weekContent = {
  eyebrow: 'Same expertise. More ways to earn.',
  titleLead: 'You earn when you train. ',
  titleAccent: 'What about the rest of your week?',
  tapPrompt: 'Tap to fill the week',
  cardTitle: 'A trainer’s week',
  badge: 'Sample',
  gridAriaLabel: 'A sample week. Training hours are filled first. Each tap fills more of the week.',
  ctaHeading: 'Your week will look different. Let’s map it together.',
  ctaNote: 'A one-to-one discovery call. No commitment.',
  ctaLabel: 'Map my week on a call',
  ctaHref: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20am%20a%20trainer.%20I%20want%20to%20book%20a%20demo.',
}

export const weekBands: WeekBand[] = [
  {
    key: 'peak',
    title: 'Peak hours',
    subtitle: 'When you are training',
    description: 'Offline delivery for your existing accounts, new accounts and RE professionals through FARE',
    swatch: '#E6C258',
    cellColor: '#F3E3B0',
  },
  {
    key: 'nonPeak',
    title: 'Non-peak hours',
    subtitle: 'The free slots in your day',
    description: '1:1 sessions, call reviews, project pitch reviews',
    swatch: '#5BB7AD',
    cellColor: '#5BB7AD',
  },
  {
    key: 'off',
    title: 'Off hours',
    subtitle: 'When you are away',
    description: 'Recorded courses, quizzes, mock templates',
    swatch: '#0A3D37',
    cellColor: '#0A3D37',
  },
]

export const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const weekRows: { label: string; slots: BandKey[] }[] = [
  { label: 'Morning', slots: ['nonPeak', 'peak', 'nonPeak', 'peak', 'nonPeak', 'peak', 'off'] },
  { label: 'Afternoon', slots: ['nonPeak', 'peak', 'nonPeak', 'nonPeak', 'nonPeak', 'peak', 'off'] },
  { label: 'Evening', slots: ['nonPeak', 'off', 'nonPeak', 'nonPeak', 'off', 'off', 'off'] },
  { label: 'Night', slots: ['off', 'off', 'off', 'off', 'off', 'off', 'off'] },
]

export function getWeekStatusMessage(active: Record<BandKey, boolean>): string {
  const { peak, nonPeak, off } = active
  if (peak && nonPeak && off) return 'Now your whole week is earning.'
  if (peak && nonPeak) return 'Your training hours and free slots are earning.'
  if (peak && off) return 'Your training hours and off hours are earning.'
  if (nonPeak && off) return 'Your free slots and off hours are earning.'
  if (peak) return 'Only your training hours are earning.'
  if (nonPeak) return 'Your free slots in the day are earning.'
  if (off) return 'Your recorded work earns while you are away.'
  return 'Tap a band to see how your week fills up.'
}

export interface WeekProps {
  active: Record<BandKey, boolean>
  onToggle: (key: BandKey) => void
}
