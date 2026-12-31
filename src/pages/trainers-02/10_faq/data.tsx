export interface TrainerFaqItem {
  question: string
  answer: string
}

export const faqHeading = 'Questions trainers ask us'

export const trainerFaqItems: TrainerFaqItem[] = [
  {
    question: 'Do I need my own course?',
    answer: 'No. You can start with your expertise.',
  },
  {
    question: 'Will I be tied to FARE?',
    answer: 'No. You keep your brand, your clients and your content. You choose what you want to do with FARE.',
  },
  {
    question: 'Who owns my content?',
    answer: 'You do. If we ever create something new together, we agree on it with you first.',
  },
  {
    question: 'Do you guarantee clients or income?',
    answer: 'No. We give you visibility and tools.',
  },
  {
    question: 'Is there a fee?',
    answer: 'The Trainer Directory has a listing fee. We explain it on the call.',
  },
  {
    question: 'I’m not from Real Estate. Can I join?',
    answer: 'Yes, if your skill helps RE professionals.',
  },
]

export const faqBanner = {
  lead: 'Still have a question? ',
  accent: 'Ask us on the call.',
  ctaLabel: 'Book a discovery call',
  ctaHref: 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20am%20a%20trainer.%20I%20want%20to%20book%20a%20demo.',
}

export const faqNextNav = {
  prompt: 'Want to see how companies find you?',
  linkLabel: 'Open the Trainer Directory',
  href: 'https://fare.training/hire-a-trainer',
}
