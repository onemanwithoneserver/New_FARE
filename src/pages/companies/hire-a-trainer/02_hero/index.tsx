import { useVariant } from '../../../../shared/device'
import type { HireTrainerHeroProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function HireTrainerHero(props: HireTrainerHeroProps) {
  return useVariant<HireTrainerHeroProps>({ desktop: Desktop, tablet: Tablet, mobile: Mobile }, props)
}
