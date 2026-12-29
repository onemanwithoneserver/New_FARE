import { useContext, useEffect, useRef, useState } from 'react'
import { DeviceContext, useVariant } from '../../../../shared/device'
import { areas, type ExperienceProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function Experience() {
  const [flips, setFlips] = useState<Record<number, boolean>>({})
  const [bulkFlip, setBulkFlip] = useState(false)
  const [slide, setSlide] = useState(0)
  const areaRef = useRef<HTMLUListElement>(null)
  const interactedRef = useRef(false)
  const device = useContext(DeviceContext)

  useEffect(() => {
    const el = areaRef.current
    if (!el) return
    let timer: number | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        timer = window.setTimeout(() => {
          if (interactedRef.current) return
          setFlips((current) => (Object.keys(current).length ? current : { 0: true }))
        }, 850)
      },
      { rootMargin: '-120px 0px -40% 0px' },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [device])

  const allFlipped = areas.every((_, i) => !!flips[i])

  const onFlip = (index: number) => {
    interactedRef.current = true
    setBulkFlip(false)
    setFlips((current) => ({ ...current, [index]: !current[index] }))
  }

  const onToggleAll = () => {
    interactedRef.current = true
    const next = !allFlipped
    setBulkFlip(true)
    const map: Record<number, boolean> = {}
    if (next) {
      areas.forEach((_, i) => {
        map[i] = true
      })
    }
    setFlips(map)
  }

  return useVariant<ExperienceProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    {
      flips,
      bulkFlip,
      allFlipped,
      onFlip,
      onToggleAll,
      areaRef,
      slide,
      onSlide: setSlide,
    },
  )
}
