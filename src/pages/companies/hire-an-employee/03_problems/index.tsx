import { useContext, useEffect, useRef, useState } from 'react'
import { DeviceContext, useVariant } from '../../../../shared/device'
import { hiringProblems, type ProblemsProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function HireEmployeeProblems() {
  const [selected, setSelected] = useState(0)
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const trackRef = useRef<HTMLUListElement>(null)
  const device = useContext(DeviceContext)

  useEffect(() => {
    if (device !== 'mobile' || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setSlide((current) => {
        const next = (current + 1) % hiringProblems.length
        const el = trackRef.current
        if (el) {
          const cardW = ((el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 286) + 12
          el.scrollTo({ left: next * cardW, behavior: 'smooth' })
        }
        return next
      })
    }, 4500)
    return () => window.clearInterval(timer)
  }, [device, paused])

  return useVariant<ProblemsProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    {
      selected,
      onSelect: setSelected,
      slide,
      onSlide: setSlide,
      paused,
      onTogglePause: () => setPaused((p) => !p),
      trackRef,
    },
  )
}
