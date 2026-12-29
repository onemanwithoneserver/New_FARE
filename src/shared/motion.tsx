import gsap from 'gsap'
import { motion } from 'motion/react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { findScrollContainer } from './gsapPolish'
import { EASE, gold } from './theme'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  style?: CSSProperties
}

export function Reveal({ children, delay = 0, y = 20, className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }

    const root = findScrollContainer(el)
    let shown = false
    const show = () => {
      if (shown) return
      shown = true
      setVisible(true)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.intersectionRatio > 0)) {
          show()
          observer.disconnect()
        }
      },
      { root, threshold: 0.02, rootMargin: '0px 0px -16px 0px' },
    )

    const raf = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect()
      const rootRect = root ? root.getBoundingClientRect() : { top: 0, bottom: window.innerHeight }
      if (rect.top < rootRect.bottom - 12 && rect.bottom > rootRect.top) {
        show()
        observer.disconnect()
      } else {
        observer.observe(el)
      }
    })

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.52, delay, ease: EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

export function GsapFloat({
  children,
  distance = 6,
  y,
  duration = 3.8,
  delay = 0,
  style,
  className,
}: {
  children: ReactNode
  distance?: number
  y?: number
  duration?: number
  delay?: number
  style?: CSSProperties
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const offset = y ?? distance

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: -offset,
        duration,
        delay,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    }, el)
    return () => ctx.revert()
  }, [offset, duration, delay])

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}

export function ScrollProgressBar({ containerRef }: { containerRef: RefObject<HTMLDivElement | null> }) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    const page = containerRef.current
    if (!bar || !page) return
    const scroller = findScrollContainer(page)

    const update = () => {
      if (scroller) {
        const max = scroller.scrollHeight - scroller.clientHeight
        const ratio = max > 0 ? Math.min(1, Math.max(0, scroller.scrollTop / max)) : 0
        gsap.to(bar, { scaleX: ratio, duration: 0.14, ease: 'power2.out', overwrite: 'auto' })
      } else {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        gsap.to(bar, { scaleX: ratio, duration: 0.14, ease: 'power2.out', overwrite: 'auto' })
      }
    }

    const target: EventTarget = scroller ?? window
    target.addEventListener('scroll', update, { passive: true })
    update()
    return () => target.removeEventListener('scroll', update)
  }, [containerRef])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'sticky',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: 70,
        background: 'rgba(10,61,55,0.06)',
        pointerEvents: 'none',
      }}
    >
      <div
        ref={barRef}
        style={{
          height: '100%',
          width: '100%',
          transformOrigin: 'left center',
          transform: 'scaleX(0)',
          background: `linear-gradient(90deg, #1B766B 0%, ${gold} 62%, #F4DC8B 100%)`,
        }}
      />
    </div>
  )
}
