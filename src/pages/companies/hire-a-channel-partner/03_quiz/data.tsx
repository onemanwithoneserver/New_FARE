export interface QuizOption {
  id: string
  text: string
  strong: boolean
  feedback: string
}

export const quizContent = {
  eyebrow: 'Project Mastery quiz',
  title: 'One quiz. Two results.',
  subtitle: 'A short quiz, made only for your project.',
  buyerPrompt: 'Your buyer just sent this',
  buyerMessage: 'I am getting a bigger flat in the same location. Why this project then?',
  buyerTime: '9:40 pm',
  questionPrompt: 'What would your channel partner reply?',
  options: [
    {
      id: 'discount',
      text: 'I will get you a discount.',
      strong: false,
      feedback: 'Drops your price on the first question, without showing why your project is worth it.',
    },
    {
      id: 'carpet',
      text: 'Is it bigger in carpet area too? Let me show you both, side by side.',
      strong: true,
      feedback: 'Holds your price, brings facts into the conversation, and moves the buyer toward a comparison visit.',
    },
    {
      id: 'brand',
      text: 'Ours is a better brand, sir.',
      strong: false,
      feedback: 'Sounds like every other sales pitch. Gives the buyer no concrete reason to choose your project.',
    },
  ] satisfies QuizOption[],
  results: [
    {
      title: 'New channel partners',
      body: 'They find your project through the quiz, and show you what they know.',
      bg: '#E8F2EF',
      textColor: '#17423D',
    },
    {
      title: 'Your existing channel partners',
      body: 'They learn your project again, and you see who is ready.',
      bg: '#FAF3DD',
      textColor: '#3B3410',
    },
  ],
}

export interface QuizProps {
  selectedId: string | null
  onSelect: (id: string) => void
}
