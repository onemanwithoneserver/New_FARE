import { FaqAccordionSection } from '../../../../shared/FaqAccordion'
import { employeeFaqItems, faqHeading } from './data'

export default function HireEmployeeFaqDesktop() {
  return <FaqAccordionSection heading={faqHeading} items={employeeFaqItems} />
}
