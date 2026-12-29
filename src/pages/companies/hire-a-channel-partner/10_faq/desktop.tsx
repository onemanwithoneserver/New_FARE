import { FaqAccordionSection } from '../../../../shared/FaqAccordion'
import { channelPartnerFaqItems, faqHeading } from './data'

export default function HireChannelPartnerFaqDesktop() {
  return <FaqAccordionSection heading={faqHeading} items={channelPartnerFaqItems} />
}
