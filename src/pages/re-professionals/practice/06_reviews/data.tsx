export const reviews = {
  title: 'Hear your own call again. This time, with feedback.',
  intro: 'Upload a customer call or a video. Your team lead or an expert finds the pattern, the reason and the fix.',
  formats: ['Customer calls', 'Project walkthrough videos', 'Reels for your personal brand'],
  cardEyebrow: 'Your call, reviewed',
  transcript: [
    { before: '“Hi sir, ', highlight: 'is this a good time?', after: '”', tone: 'good' as const },
    { before: '“May I ask ', highlight: 'what budget you have in mind?', after: '”', tone: 'good' as const },
    { before: '“', highlight: 'I will send the details on WhatsApp.', after: '”', tone: 'warn' as const },
  ],
  reviewer: 'Your team lead',
  breakdown: [
    ['Pattern', 'Ends the call without a next step.'],
    ['Reason', 'Waits for the buyer to decide.'],
    ['Fix', 'Offer two site visit times.'],
  ] as const,
  caption: 'Sample review',
}
