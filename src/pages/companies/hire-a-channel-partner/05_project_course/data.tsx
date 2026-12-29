export interface CourseLesson {
  num: string
  title: string
  description: string
  isQuiz?: boolean
}

export const projectCourseContent = {
  eyebrow: 'Project course',
  title: 'You know how to position it. Do they?',
  subtitle: 'The channel partner heard it once. Their team never did.',
  relay: [
    {
      speaker: 'You say',
      quote: '“Low-density homes. Big balconies. 15 minutes from work.”',
      bg: '#FAF3DD',
      speakerColor: '#3B3410',
    },
    {
      speaker: 'The channel partner remembers',
      quote: '“Good location. Good homes.”',
      bg: '#E8F2EF',
      speakerColor: '#17423D',
    },
    {
      speaker: 'Their team tells the buyer',
      quote: '“Best price, sir. Book today.”',
      bg: '#DCE6E3',
      speakerColor: '#4A4C55',
    },
  ],
  coursePitchTitle: 'One course. One pitch. Their whole team.',
  coursePitchBody:
    'Your project, taught the way you want it sold. Make a channel partner the team lead, and they invite their own team to the course and the quiz.',
  previewCompany: 'Your company name',
  previewTitle: 'How to sell our project',
  previewMeta: '10 lessons and 2 quizzes',
  previewLesson: 'Lesson 3: Buyer persona and positioning',
  part1: {
    label: 'Part 1',
    title: 'Know the project',
    bg: '#EEF5F2',
    lessons: [
      { num: '1', title: 'Project fundamentals', description: 'Developer, approvals, land, towers and homes.' },
      { num: '2', title: 'Location highlights and USPs', description: 'What is nearby, and why it matters to the buyer.' },
      { num: '3', title: 'Buyer persona and positioning', description: 'Who it is for, and the one line everyone says.' },
      { num: '4', title: 'Buyer FAQs', description: 'The right answer to every common question.' },
      { num: '5', title: 'Sample pre-sales pitch', description: 'Listen to it. Then practice it.' },
      { num: '6', title: 'Quiz 1', description: 'Pass it to become Pitch Ready.', isQuiz: true },
    ] satisfies CourseLesson[],
  },
  part2: {
    label: 'Part 2',
    title: 'Sell it the right way',
    bg: '#F5F1E6',
    lessons: [
      { num: '7', title: 'Price and payment plans', description: 'Explain the cost sheet without confusing the buyer.' },
      { num: '8', title: 'Comparing with other projects', description: 'What to say when the buyer brings one up.' },
      { num: '9', title: 'The site visit', description: 'What to show first, and what to say there.' },
      { num: '10', title: 'Objections, and what not to promise', description: 'Honest answers that keep the buyer’s trust.' },
      { num: '11', title: 'Follow-up and booking', description: 'What happens after the visit, step by step.' },
      { num: '12', title: 'Quiz 2', description: 'Pass it to become Project Master.', isQuiz: true },
    ] satisfies CourseLesson[],
  },
  footnote: 'A sample course plan. We shape the lessons around your project.',
}
