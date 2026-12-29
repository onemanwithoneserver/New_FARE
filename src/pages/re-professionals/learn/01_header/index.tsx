import BaseHeader from '../../../home/01_header'
import { currentPath } from './data'

export default function Header() {
  return <BaseHeader currentPath={currentPath} />
}
