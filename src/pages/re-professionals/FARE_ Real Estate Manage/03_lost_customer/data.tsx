import { SITE } from '../../../../shared/theme'

export const title = 'The customer won’t tell you why they didn’t book.'
export const subtitle = 'So where did you lose them?'

export const stages = [
  { name: 'Leads', quote: '“I am not looking for property now.”', talking: 9, lost: 3 },
  { name: 'First call', quote: '“Send me the details on WhatsApp.”', talking: 7, lost: 2 },
  { name: 'Follow-up', quote: '“I told you, I am still thinking.”', talking: 5, lost: 2 },
  { name: 'Site visit', quote: '“Nice place. We will let you know.”', talking: 3, lost: 2 },
  { name: 'Negotiation', quote: '“What is your best price?”', talking: 2, lost: 1 },
  { name: 'Closing', quote: '“We will discuss at home and call you.”', talking: 1, lost: 1 },
]

export const gapsTitle = 'Good at one thing, stuck at another?'
export const gaps = [
  ['You know one segment well.', 'The customer asks about another.'],
  ['You are new and ready.', 'You don’t know the market yet.'],
  ['You know digital marketing.', 'The campaign never goes live.'],
  ['You never miss a follow-up.', 'You give in on price.'],
  ['You close the most.', 'Your team can’t.'],
]

export const callout = {
  text: 'A real customer won’t tell you what went wrong. Practice on FARE will.',
  action: 'Register free',
  href: `${SITE}/register`,
}

export interface LostProps {
  stage: number
  onStage: (index: number) => void
}
