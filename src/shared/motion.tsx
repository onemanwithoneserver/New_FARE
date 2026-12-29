import gsap from 'gsap'
import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { findScrollContainer } from './gsapPolish'
import { gold } from './theme'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  style?: CSSProperties
}

export function Reveal({ children, delay = 0, y = 16, className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      return
    }

    const root = findScrollContainer(el)
    const offset = Math.min(20, Math.max(8, y))
    let wasIntersecting = false

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        if (entry.isIntersecting && !wasIntersecting) {
          wasIntersecting = true
          gsap.killTweensOf(el)
          gsap.fromTo(
            el,
            { y: offset, opacity: 0.06, scale: 0.988, filter: 'blur(2.5px)' },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
              duration: 0.6,
              delay,
              ease: 'power3.out',
              clearProps: 'transform,opacity,filter',
            },
          )
        } else if (!entry.isIntersecting) {
          wasIntersecting = false
        }
      },
      { root, threshold: 0.02 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      gsap.killTweensOf(el)
    }
  }, [delay, y])

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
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
