import { SITE } from '../../../../shared/theme'

export const hero = {
  eyebrow: 'Practice',
  headlineLead: 'Practice the call ',
  headlineHighlight: 'before the real one.',
  intro: 'Quizzes, games, 1:1 mentoring and call reviews, made for Hyderabad Real Estate.',
  cta: { label: 'Start with a free quiz', href: `${SITE}/recap-quiz` },
  durationNote: '10 questions. 3 minutes.',
}

export interface ReplyOption {
  id: string
  label: string
  agentText: string
  buyerReply: string
  feedbackTitle: string
  feedbackNote: string
  score: string
}

export interface MockCallScenario {
  id: string
  question: string
  replyChoices: ReplyOption[]
}

export const mockCallScenarios: MockCallScenario[] = [
  {
    id: 'price-higher',
    question: 'Your price is higher than the next project.',
    replyChoices: [
      {
        id: 'value',
        label: 'Show difference',
        agentText: 'Yes. Shall I show you what you get for the difference?',
        buyerReply: 'Okay. Show me.',
        feedbackTitle: 'Good. You didn’t argue.',
        feedbackNote: 'Next time, ask about the family first.',
        score: '78',
      },
      {
        id: 'question',
        label: 'Ask criteria',
        agentText: 'Fair point. Which corridor or home size are you comparing?',
        buyerReply: 'A 3BHK facing east near Tellapur.',
        feedbackTitle: 'Strong discovery.',
        feedbackNote: 'You uncovered their exact criteria before quoting.',
        score: '92',
      },
    ],
  },
  {
    id: 'discount-ask',
    question: 'Can you knock off ₹3 lakh from the total price?',
    replyChoices: [
      {
        id: 'floor-option',
        label: 'Offer floor choice',
        agentText: 'The base rate is fixed, though a lower floor saves ₹2.4 lakh cleanly.',
        buyerReply: 'Lower floor works if sunlight stays open.',
        feedbackTitle: 'Calm framing.',
        feedbackNote: 'You protected margin without saying a flat no.',
        score: '81',
      },
      {
        id: 'lifestyle-value',
        label: 'Anchor daily view',
        agentText: 'Before pricing, let’s check if the balcony view matches your daily routine.',
        buyerReply: 'Fair, morning light matters most to my parents.',
        feedbackTitle: 'Smart priority shift.',
        feedbackNote: 'Buyer focused on family fit before asking for a cut.',
        score: '94',
      },
    ],
  },
  {
    id: 'rera-delay',
    question: 'Builders delay handover by a year. How can I be sure?',
    replyChoices: [
      {
        id: 'rera-proof',
        label: 'Share RERA status',
        agentText: 'Our RERA completion date and quarterly milestone photos are public.',
        buyerReply: 'Send me the RERA number so I can verify.',
        feedbackTitle: 'Transparent proof.',
        feedbackNote: 'Pair the link with last month’s site progress photo.',
        score: '84',
      },
      {
        id: 'site-walk',
        label: 'Invite site check',
        agentText: 'Tower B structure is already at floor 14. Want to walk it this Saturday?',
        buyerReply: 'Saturday 11 AM works for my wife and me.',
        feedbackTitle: 'Decisive close.',
        feedbackNote: 'Physical proof turned hesitation into a booked visit.',
        score: '96',
      },
    ],
  },
  {
    id: 'orr-distance',
    question: 'Kokapet feels too far from my office in HITEC City.',
    replyChoices: [
      {
        id: 'commute-time',
        label: 'Quote ORR drive',
        agentText: 'Via the ORR exit it takes 16 minutes during peak morning hours.',
        buyerReply: 'Sixteen minutes is manageable if exit traffic moves.',
        feedbackTitle: 'Clear route check.',
        feedbackNote: 'Ask their shift timings next to confirm peak overlap.',
        score: '79',
      },
      {
        id: 'daily-loop',
        label: 'Ask school & office',
        agentText: 'Where do the kids go to school, and which gate do you enter HITEC from?',
        buyerReply: 'Oakridge and Mindspace gate — ORR actually hits both directly.',
        feedbackTitle: 'Buyer convinced self.',
        feedbackNote: 'Mapping their daily commute solved the objection.',
        score: '91',
      },
    ],
  },
  {
    id: 'resale-compare',
    question: 'We saw a ready flat nearby for the exact same budget.',
    replyChoices: [
      {
        id: 'carpet-check',
        label: 'Compare carpet area',
        agentText: 'Did that flat give you 72% usable carpet area and zero dampness warranty?',
        buyerReply: 'Actually its hallway and kitchen felt cramped inside.',
        feedbackTitle: 'Sharp contrast.',
        feedbackNote: 'Walk them through usable room dimensions on site.',
        score: '85',
      },
      {
        id: 'move-timeline',
        label: 'Ask move-in date',
        agentText: 'Are you moving in next month, or closer to next academic year?',
        buyerReply: 'Next June — we actually prefer a brand-new handover.',
        feedbackTitle: 'Timeline alignment.',
        feedbackNote: 'You matched the buyer’s real moving window.',
        score: '93',
      },
    ],
  },
]

export const mockCall = {
  messages: [
    { side: 'buyer' as const, text: mockCallScenarios[0].question },
    { side: 'agent' as const, text: mockCallScenarios[0].replyChoices[0].agentText },
    { side: 'buyer' as const, text: mockCallScenarios[0].replyChoices[0].buyerReply },
  ],
  feedbackTitle: mockCallScenarios[0].replyChoices[0].feedbackTitle,
  feedbackNote: mockCallScenarios[0].replyChoices[0].feedbackNote,
  score: mockCallScenarios[0].replyChoices[0].score,
  caption: 'Sample mock call',
  replyChoices: mockCallScenarios[0].replyChoices,
}

export const jumpLinks = [
  { title: 'Quizzes', subtitle: 'A new one every week', href: '#quizzes' },
  { title: 'Games', subtitle: 'Learn by playing', href: '#games' },
  { title: '1:1 Mentoring', subtitle: 'One goal, one mentor', href: '#mentoring' },
  { title: 'Call reviews', subtitle: 'Hear your call again', href: '#reviews' },
]
