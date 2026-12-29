import { useVariant } from '../../../../shared/device'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function FreelanceBook() {
  return useVariant({ desktop: Desktop, tablet: Tablet, mobile: Mobile })
}
