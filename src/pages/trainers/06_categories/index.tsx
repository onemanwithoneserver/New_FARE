import { useContext, useEffect, useRef, useState } from 'react'
import { DeviceContext, useVariant } from '../../../shared/device'
import type { CategoriesProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function TrainersCategories() {
  const [flips, setFlips] = useState<Record<number, boolean>>({})
  const [slide, setSlide] = useState(0)
  const areaRef = useRef<HTMLUListElement>(null)
  const device = useContext(DeviceContext)

  useEffect(() => {
    const el = areaRef.current
    if (!el) return
    let timer: number | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        timer = window.setTimeout(() => setFlips((current) => (Object.keys(current).length ? current : { 0: true })), 900)
      },
      { rootMargin: '-120px 0px -40% 0px' },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [device])

  return useVariant<CategoriesProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    {
      flips,
      onFlip: (i) => setFlips((current) => ({ ...current, [i]: !current[i] })),
      areaRef,
      slide,
      onSlide: setSlide,
    },
  )
}
