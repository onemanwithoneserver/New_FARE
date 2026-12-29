export interface EngageWay {
  id: 'visibility' | 'mentoring'
  title: string
  subtitle: string
  bullets: string[]
  bestFor: string
  figures: {
    id: 'visQuiz' | 'visCard' | 'menMeet' | 'menScore'
    className: string
    alt: string
    width: number
    height: number
    caption: string
  }[]
}

export const waysContent = {
  titleLead: '2 ways to engage. ',
  titleAccent: 'Meet them. Then hire them.',
  footnote: 'Screens from the FARE app, with sample names and numbers',
  ways: [
    {
      id: 'visibility',
      title: 'Visibility',
      subtitle: 'Your recruitment ad, right where they learn.',
      bullets: [
        'Share your ad and openings',
        'Learners see it near videos, lessons and quiz results',
        'Interested ones apply to you directly',
      ],
      bestFor: 'Best for volume hiring',
      figures: [
        {
          id: 'visQuiz',
          className: 'ps00',
          alt: 'FARE quiz page, with freelance work from companies shown between the quizzes',
          width: 828,
          height: 856,
          caption: 'Your work shows between the quizzes',
        },
        {
          id: 'visCard',
          className: 'ps01',
          alt: 'A company’s freelance post on FARE, with an Apply button',
          width: 794,
          height: 722,
          caption: 'One tap to apply to you',
        },
      ],
    },
    {
      id: 'mentoring',
      title: 'Mentoring',
      subtitle: 'Coach them first. Hire the ones you like.',
      bullets: [
        'Your leader meets them in an introduction session',
        'Selects people and takes a mock session',
        'Gives feedback, and invites the ones who improve',
      ],
      bestFor: 'Best for hand-picked people',
      figures: [
        {
          id: 'menMeet',
          className: 'ps10',
          alt: 'A mentor and a learner on a video call on FARE',
          width: 714,
          height: 584,
          caption: 'Your leader meets them on a call',
        },
        {
          id: 'menScore',
          className: 'ps11',
          alt: 'A mentor gives a score and a note after a mock session',
          width: 860,
          height: 828,
          caption: 'Then scores the mock session',
        },
      ],
    },
  ] satisfies EngageWay[],
}
