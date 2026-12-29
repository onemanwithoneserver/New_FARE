import { useEffect, useRef, useState } from 'react'
import { useVariant } from '../../../../shared/device'
import type { AssociatesPromoBarProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function HireAssociatesPromoBar() {
  const [visible, setVisible] = useState(false)
  const [closed, setClosed] = useState(false)
  const barRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const page = barRef.current?.parentElement
      if (page && page.getBoundingClientRect().top < -24) setVisible(true)
    }
    window.addEventListener('scroll', onScroll, true)
    return () => window.removeEventListener('scroll', onScroll, true)
  }, [])

  const bar = useVariant<AssociatesPromoBarProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    { barRef, visible, onClose: () => setClosed(true) },
  )
  return closed ? null : bar
}
