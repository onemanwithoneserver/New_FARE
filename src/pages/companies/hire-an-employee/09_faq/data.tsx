export interface EmployeeFaqItem {
  question: string
  answer: string
}

export const faqHeading = 'Questions companies ask us'

export const employeeFaqItems: EmployeeFaqItem[] = [
  {
    question: 'Do you send us profiles?',
    answer: 'No. Candidates apply directly to you, and you decide.',
  },
  {
    question: 'Is their information checked?',
    answer: 'Yes. Without a PAN and Aadhaar check, nobody can apply. The sales record is self-claimed, and we mark it that way.',
  },
  {
    question: 'What do we need to post a job?',
    answer: 'Your GST, RERA number and company PAN. We verify, then you post.',
  },
  {
    question: 'Do we have to write the job description?',
    answer: 'No. Pick a role template, change what you need, and post.',
  },
  {
    question: 'Do we still need to interview?',
    answer: 'Yes. Nothing replaces meeting them face to face. You just don’t spend that time on the basics.',
  },
  {
    question: 'Do you guarantee a hire?',
    answer: 'No. We help you know more before you decide.',
  },
  {
    question: 'We need channel partners, not employees.',
    answer: 'There is a separate solution for that: Hire a Channel Partner.',
  },
]
