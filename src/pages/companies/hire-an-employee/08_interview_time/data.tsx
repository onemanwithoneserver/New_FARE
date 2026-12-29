export interface TimeSegment {
  minutes: number
  label: string
  bg: string
  fg: string
  highlighted: boolean
}

export const interviewTimeContent = {
  titleLead: 'Your company’s time is valuable. ',
  titleAccent: 'Spend most of it on what matters.',
  intro: 'Take one 30-minute interview for a Sales Executive. This is an example of where the minutes go.',
  regular: {
    title: 'Regular interview',
    summary: '5 minutes on what matters',
    segments: [
      { minutes: 10, label: 'Introduction and past work', bg: '#527570', fg: '#FFFFFF', highlighted: false },
      { minutes: 8, label: 'Homes and areas they know', bg: '#4E716C', fg: '#FFFFFF', highlighted: false },
      { minutes: 7, label: 'Basic sales questions', bg: '#416460', fg: '#FFFFFF', highlighted: false },
      { minutes: 5, label: 'Behaviour, tough situations, fit', bg: '#E6C258', fg: '#0A3D37', highlighted: true },
    ] satisfies TimeSegment[],
  },
  fare: {
    title: 'Interview via FARE',
    summary: 'All 30 minutes on what matters',
    segments: [
      { minutes: 8, label: 'Behaviour', bg: '#E6C258', fg: '#0A3D37', highlighted: true },
      { minutes: 8, label: 'Handling tough situations', bg: '#E6C258', fg: '#0A3D37', highlighted: true },
      { minutes: 7, label: 'Culture fit', bg: '#E6C258', fg: '#0A3D37', highlighted: true },
      { minutes: 7, label: 'Team fit', bg: '#E6C258', fg: '#0A3D37', highlighted: true },
    ] satisfies TimeSegment[],
    footnote: 'Their past work, areas and basic sales answers are already on the profile. You read them before you meet.',
  },
  ctaHeading: 'Hiring now? Bring us that opening.',
  ctaSubtitle: 'We’ll show you how it works for that role. No commitment.',
  ctaLabel: 'Schedule a call',
  ctaHref: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20we%20want%20to%20hire%20employees.%20Please%20book%20a%20free%20demo.',
}
