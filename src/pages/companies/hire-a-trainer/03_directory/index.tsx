import { useVariant } from '../../../../shared/device'
import type { DirectoryProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function HireTrainerDirectory(props: DirectoryProps) {
  return useVariant<DirectoryProps>({ desktop: Desktop, tablet: Tablet, mobile: Mobile }, props)
}
