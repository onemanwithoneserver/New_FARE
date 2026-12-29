import { SITE } from '../../../../shared/theme'

export const webinarsCopy = {
  title: 'Webinars by people who do the work',
  intro: 'Pick your topic and register. You get the date, the joining link and a chance to ask your question.',
  registerLabel: 'Register now',
  registerHref: `${SITE}/register`,
}

export interface WebinarGroup {
  category: string
  items: { title: string; description: string }[]
}

export const webinarGroups: WebinarGroup[] = [
  {
    category: 'Plotted development agents',
    items: [
      {
        title: 'Traditional Plot Agents ఎక్కడ stuck అవుతున్నారు? ఎలా transform అవ్వాలి?',
        description: 'Why many traditional plot agents stop growing, and the changes that help them move forward.',
      },
      {
        title: 'Freelance Agent గా ఒంటరిగా struggle అవుతున్నారా? Digital-first approach తో మీ productivity ఎలా పెంచుకోవాలి?',
        description: 'How a freelance agent working alone can get more done with digital tools.',
      },
    ],
  },
  {
    category: 'Channel partners',
    items: [
      {
        title: 'Why most channel partners struggle, and how top players score consistently',
        description: 'What separates channel partners who close steadily from those who struggle.',
      },
      {
        title: 'Plotted development: the asset class most CPs neglect',
        description: 'Why plotted development is worth a residential channel partner’s time.',
      },
    ],
  },
  {
    category: 'Employees',
    items: [
      {
        title: 'What Hyderabad Real Estate companies expect: skills for every role',
        description: 'The skills Hyderabad Real Estate companies look for in each role.',
      },
      {
        title: 'From Sales Executive to Team Leader: what gets you promoted',
        description: 'What it takes to grow from a sales executive into a team leader.',
      },
    ],
  },
  {
    category: 'Freshers and students',
    items: [
      {
        title: 'Real Estate careers for students: why and how',
        description: 'Why Real Estate is a good career for students, and how to get started.',
      },
      {
        title: 'Your first 90 days in Real Estate: what to learn, earn and avoid',
        description: 'A plan for your first 90 days in Real Estate.',
      },
    ],
  },
  {
    category: 'New markets for agents',
    items: [
      {
        title: 'From homes and plots to commercial: how agents can get started',
        description: 'How agents who sell homes and plots can start with commercial property.',
      },
      {
        title: 'Fractional investment and REITs: the fundamentals, and can agents adapt?',
        description: 'The basics of fractional investment and REITs, and whether agents can work with them.',
      },
    ],
  },
]
