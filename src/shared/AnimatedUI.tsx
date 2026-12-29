import { motion } from 'motion/react'
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { findScrollContainer } from './gsapPolish'
import { EASE, gold } from './theme'

export function BorderBeam({
  colorFrom = gold,
  colorTo = '#248A6E',
  duration = 9,
  borderRadius = 8,
}: {
  colorFrom?: string
  colorTo?: string
  duration?: number
  borderRadius?: number
}) {
  return (
    <span
      aria-hidden="true"
      className="fare-border-beam"
      style={
        {
          position: 'absolute',
          inset: 0,
          borderRadius,
          padding: 1,
          opacity: 0.45,
          pointerEvents: 'none',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          overflow: 'hidden',
          '--beam-from': colorFrom,
          '--beam-to': colorTo,
          '--beam-duration': `${duration}s`,
        } as CSSProperties
      }
    />
  )
}

export function DotPattern({
  color = 'rgba(230,194,88,0.18)',
  gap = 24,
  radius = 1.2,
  opacity = 0.7,
}: {
  color?: string
  gap?: number
  radius?: number
  opacity?: number
}) {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity,
        maskImage: 'radial-gradient(ellipse 80% 75% at 72% 42%, #000 18%, transparent 82%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 72% 42%, #000 18%, transparent 82%)',
      }}
    >
      <defs>
        <pattern id="fare-dot-grid" width={gap} height={gap} patternUnits="userSpaceOnUse">
          <circle cx={radius + 1} cy={radius + 1} r={radius} fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#fare-dot-grid)" />
    </svg>
  )
}

export function AnimatedShinyPill({
  children,
  icon,
  style,
}: {
  children: ReactNode
  icon?: ReactNode
  style?: CSSProperties
}) {
  return (
    <span
      className="fare-shiny-pill"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 9,
        padding: '6px 14px',
        borderRadius: 999,
        background: 'rgba(230, 194, 88, 0.12)',
        border: '1px solid rgba(230, 194, 88, 0.24)',
        color: gold,
        fontSize: 15.5,
        lineHeight: 1.3,
        fontWeight: 600,
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {icon ?? <span aria-hidden="true" className="fare-live-dot" />}
      <span>{children}</span>
    </span>
  )
}

export function SpotlightCard({
  children,
  spotlightColor = 'rgba(230, 194, 88, 0.16)',
  className,
  style,
}: {
  children: ReactNode
  spotlightColor?: string
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={className ? `fare-spotlight ${className}` : 'fare-spotlight'}
      style={
        {
          position: 'relative',
          '--spot-color': spotlightColor,
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  )
}

export function NumberTicker({
  value,
  suffix = '',
  prefix = '',
  duration = 820,
}: {
  value: number
  suffix?: string
  prefix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      return
    }

    const root = findScrollContainer(el)
    let raf = 0
    let wasIntersecting = false

    const runCount = () => {
      cancelAnimationFrame(raf)
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(Math.round(eased * value))
        if (progress < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        if (entry.isIntersecting && !wasIntersecting) {
          wasIntersecting = true
          runCount()
        } else if (!entry.isIntersecting) {
          wasIntersecting = false
        }
      },
      { root, threshold: 0.2 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration])

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

export function BlurText({
  children,
  delay = 0,
  style,
  className,
}: {
  children: ReactNode
  delay?: number
  style?: CSSProperties
  className?: string
}) {
  return (
    <motion.span
      initial={{ opacity: 0, filter: 'blur(6px)', y: 10 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      transition={{ duration: 0.56, delay, ease: EASE }}
      className={className}
      style={{ display: 'inline-block', ...style }}
    >
      {children}
    </motion.span>
  )
}
