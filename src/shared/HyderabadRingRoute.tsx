import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { EASE, gold, greenDeep } from './theme'

interface OrrStop {
  name: string
  question: string
  answer: string
  workTitle: string
  workNote: string
  t: number
  labelDx: number
  labelDy: number
  align?: 'start' | 'middle' | 'end'
}

const orrPath =
  'M 136 154 C 154 114, 184 96, 224 102 C 254 106, 266 72, 304 68 C 344 64, 362 96, 398 92 C 440 88, 472 118, 466 158 C 460 192, 496 212, 488 250 C 480 288, 444 294, 422 318 C 398 344, 356 324, 318 338 C 280 352, 246 348, 212 326 C 180 306, 134 316, 114 282 C 94 248, 128 220, 118 192 C 110 170, 122 164, 136 154 Z'

const orrStops: OrrStop[] = [
  { name: 'Kompally', question: 'Need full-time hours?', answer: 'Take weekend projects.', workTitle: 'Sales & CP', workNote: 'Ready apartments', t: 0.14, labelDx: 0, labelDy: -22, align: 'middle' },
  { name: 'Ghatkesar', question: 'How do payouts work?', answer: 'Direct pay per closing.', workTitle: 'Site Visits', workNote: 'Weekend buyer tours', t: 0.31, labelDx: 14, labelDy: -16, align: 'start' },
  { name: 'LB Nagar', question: 'Who gives the leads?', answer: 'Verified firms on FARE.', workTitle: 'Buyer Calls', workNote: 'Leads & support', t: 0.49, labelDx: 12, labelDy: 24, align: 'start' },
  { name: 'Shamshabad', question: 'Only apartments?', answer: 'Open plots & villas too.', workTitle: 'Plot Tours', workNote: 'Open plots & farms', t: 0.65, labelDx: -10, labelDy: 26, align: 'middle' },
  { name: 'Gachibowli', question: 'Need your own office?', answer: 'Pitch & host site visits.', workTitle: 'Villa Launch', workNote: 'Channel partners', t: 0.81, labelDx: -14, labelDy: 18, align: 'end' },
  { name: 'Miyapur', question: 'Work near home?', answer: 'Pick projects in your zone.', workTitle: 'Project Reels', workNote: 'Content & video', t: 0.94, labelDx: -14, labelDy: -14, align: 'end' },
]

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

function getCarStateAtCycle(elapsedSec: number) {
  const segmentSec = 2.9
  const moveSec = 1.65
  const totalStops = orrStops.length
  const totalSec = segmentSec * totalStops
  const cycle = ((elapsedSec % totalSec) + totalSec) % totalSec
  const segIndex = Math.floor(cycle / segmentSec)
  const segTime = cycle - segIndex * segmentSec

  const fromStop = orrStops[segIndex]
  const toStop = orrStops[(segIndex + 1) % totalStops]
  const fromT = fromStop.t
  const toT = toStop.t < fromStop.t ? toStop.t + 1 : toStop.t

  if (segTime >= moveSec) {
    return { t: toT % 1, stoppedAt: (segIndex + 1) % totalStops }
  }

  const p = easeInOutCubic(segTime / moveSec)
  return { t: (fromT + (toT - fromT) * p) % 1, stoppedAt: null as number | null }
}

export function HyderabadRingRouteVisual() {
  const pathRef = useRef<SVGPathElement>(null)
  const carRef = useRef<SVGGElement>(null)
  const [stopCoords, setStopCoords] = useState<{ x: number; y: number }[]>([])
  const [stoppedAt, setStoppedAt] = useState<number | null>(4)
  const [carPos, setCarPos] = useState<{ x: number; y: number; angle: number }>({ x: 148, y: 166, angle: 0 })

  useEffect(() => {
    const pathEl = pathRef.current
    if (!pathEl) return
    const totalLen = pathEl.getTotalLength()
    if (!totalLen) return

    const coords = orrStops.map((s) => {
      const pt = pathEl.getPointAtLength(s.t * totalLen)
      return { x: pt.x, y: pt.y }
    })
    const initId = requestAnimationFrame(() => setStopCoords(coords))

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      const staticPt = pathEl.getPointAtLength(orrStops[4].t * totalLen)
      const staticId = requestAnimationFrame(() => {
        setCarPos({ x: staticPt.x, y: staticPt.y, angle: -25 })
        setStoppedAt(4)
      })
      return () => {
        cancelAnimationFrame(initId)
        cancelAnimationFrame(staticId)
      }
    }

    let raf = 0
    let startTime: number | null = null
    let lastStop: number | null = -1

    const tick = (now: number) => {
      if (startTime === null) startTime = now
      const elapsedSec = (now - startTime) / 1000
      const { t, stoppedAt: currentStop } = getCarStateAtCycle(elapsedSec)

      const dist = t * totalLen
      const pt = pathEl.getPointAtLength(dist)
      const prevDist = (dist - 3 + totalLen) % totalLen
      const nextDist = (dist + 3) % totalLen
      const p1 = pathEl.getPointAtLength(prevDist)
      const p2 = pathEl.getPointAtLength(nextDist)
      const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI

      if (carRef.current) {
        carRef.current.setAttribute('transform', `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)}) rotate(${angle.toFixed(1)})`)
      }

      if (currentStop !== lastStop) {
        lastStop = currentStop
        setStoppedAt(currentStop)
        setCarPos({ x: pt.x, y: pt.y, angle })
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(initId)
      cancelAnimationFrame(raf)
    }
  }, [])

  const activeStop = stoppedAt !== null ? orrStops[stoppedAt] : null
  const activeCoord = stoppedAt !== null ? stopCoords[stoppedAt] : null

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg
        role="img"
        aria-label="Animated Hyderabad Outer Ring Road route stopping across key city corridors"
        viewBox="0 0 580 410"
        style={{ display: 'block', width: '100%', height: 'auto', overflow: 'visible', fontFamily: 'Figtree, sans-serif' }}
      >
        <defs>
          <filter id="hrr-car-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="hrr-center-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1B766B" stopOpacity="0.42" />
            <stop offset="65%" stopColor="#0A3D37" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0A3D37" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hrr-headlight" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#E6C258" stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle cx="300" cy="208" r="94" fill="url(#hrr-center-glow)" />
        <motion.circle
          cx="300"
          cy="208"
          r="66"
          fill="none"
          stroke="rgba(230, 194, 88, 0.28)"
          strokeWidth="1.2"
          strokeDasharray="5 7"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '300px 208px' }}
        />
        <circle
          cx="300"
          cy="208"
          r="54"
          fill="rgba(7, 45, 40, 0.9)"
          stroke={stoppedAt !== null ? gold : 'rgba(230, 194, 88, 0.42)'}
          strokeWidth="1.4"
        />
        {stoppedAt !== null && (
          <motion.circle
            key={`hub-pulse-${stoppedAt}`}
            cx="300"
            cy="208"
            r="54"
            fill="none"
            stroke={gold}
            strokeWidth="1.6"
            initial={{ r: 54, opacity: 0.7 }}
            animate={{ r: 72, opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
        )}
        <g transform="translate(300 183)">
          <rect x="-10" y="-1" width="5" height="9" rx="1" fill="rgba(230,194,88,0.45)" />
          <rect x="-3" y="-6" width="6" height="14" rx="1" fill={gold} />
          <rect x="5" y="1" width="5" height="7" rx="1" fill="rgba(230,194,88,0.65)" />
        </g>
        <text
          x="300"
          y="206"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="1.4"
          fill="rgba(255, 255, 255, 0.72)"
        >
          FREELANCE WORK
        </text>
        <text
          x="300"
          y="223"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill={stoppedAt !== null ? gold : '#FFFFFF'}
        >
          {stoppedAt !== null ? orrStops[stoppedAt].workTitle : 'On Your Terms'}
        </text>
        <text
          x="300"
          y="237"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="500"
          fill="rgba(230, 220, 196, 0.66)"
        >
          {stoppedAt !== null ? orrStops[stoppedAt].workNote : 'Work near you'}
        </text>

        <path d={orrPath} fill="none" stroke="rgba(5, 29, 26, 0.55)" strokeWidth="22" strokeLinejoin="round" strokeLinecap="round" />
        <path d={orrPath} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
        <path d={orrPath} fill="none" stroke="rgba(27,118,107,0.68)" strokeWidth="9.5" strokeLinejoin="round" strokeLinecap="round" />
        <motion.path
          ref={pathRef}
          d={orrPath}
          fill="none"
          stroke={gold}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="16 14"
          animate={{ strokeDashoffset: [0, -120] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
        />

        {orrStops.map((stop, idx) => {
          const coord = stopCoords[idx]
          if (!coord) return null
          const isCurrent = stoppedAt === idx
          return (
            <g key={stop.name}>
              {isCurrent && (
                <motion.circle
                  cx={coord.x}
                  cy={coord.y}
                  r="10"
                  fill="none"
                  stroke={gold}
                  strokeWidth="2"
                  initial={{ r: 8, opacity: 0.9 }}
                  animate={{ r: [8, 25], opacity: [0.85, 0] }}
                  transition={{ duration: 1.3, repeat: Infinity, ease: 'easeOut' }}
                />
              )}
              <circle
                cx={coord.x}
                cy={coord.y}
                r={isCurrent ? 11 : 8.5}
                fill={isCurrent ? 'rgba(230, 194, 88, 0.2)' : 'rgba(255, 255, 255, 0.1)'}
              />
              <circle
                cx={coord.x}
                cy={coord.y}
                r={isCurrent ? 7 : 5}
                fill={isCurrent ? gold : '#FFFFFF'}
                stroke={greenDeep}
                strokeWidth="2"
              />
              <text
                x={coord.x + stop.labelDx}
                y={coord.y + stop.labelDy}
                textAnchor={stop.align ?? 'middle'}
                fontSize={isCurrent ? '13.5' : '12'}
                fontWeight={isCurrent ? '700' : '500'}
                fill={isCurrent ? gold : 'rgba(230, 220, 196, 0.78)'}
              >
                {stop.name}
              </text>
            </g>
          )
        })}

        <g
          ref={carRef}
          transform={`translate(${carPos.x} ${carPos.y}) rotate(${carPos.angle})`}
          filter="url(#hrr-car-glow)"
        >
          <polygon points="14,-5 38,-14 38,14 14,5" fill="url(#hrr-headlight)" />
          <rect x="-15" y="-8.5" width="30" height="17" rx="4" fill={gold} stroke={greenDeep} strokeWidth="1.6" />
          <rect x="-6" y="-6" width="13" height="12" rx="2" fill="#0A3D37" />
          <rect x="-2" y="-5" width="6" height="10" rx="1" fill="#5BB7AD" fillOpacity="0.65" />
          <circle cx="14.5" cy="-4.5" r="2" fill="#FFF7D6" />
          <circle cx="14.5" cy="4.5" r="2" fill="#FFF7D6" />
          <circle cx="-14.5" cy="-4.5" r="1.6" fill="#E6C258" />
          <circle cx="-14.5" cy="4.5" r="1.6" fill="#E6C258" />
        </g>
      </svg>

      <AnimatePresence mode="wait">
        {activeStop && activeCoord && (() => {
          const isTopEdge = activeCoord.y < 140
          return (
            <motion.div
              key={activeStop.name}
              initial={{ opacity: 0, y: isTopEdge ? -4 : 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: isTopEdge ? 4 : -4, scale: 0.94 }}
              transition={{ duration: 0.24, ease: EASE }}
              style={{
                position: 'absolute',
                left: `${Math.min(76, Math.max(24, (activeCoord.x / 580) * 100))}%`,
                top: `${(((isTopEdge ? activeCoord.y + 24 : activeCoord.y - 26) / 410) * 100).toFixed(2)}%`,
                transform: isTopEdge ? 'translate(-50%, 0%)' : 'translate(-50%, -100%)',
                pointerEvents: 'none',
                display: 'grid',
                gap: 5,
                padding: '8px 12px',
                borderRadius: 8,
                background: 'rgba(6, 38, 34, 0.96)',
                border: '1px solid rgba(230, 194, 88, 0.58)',
                boxShadow: '0 10px 26px -8px rgba(2, 16, 14, 0.65)',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 600, color: '#FFFFFF' }}>
                <span style={{ padding: '1px 6px', borderRadius: 4, background: 'rgba(230, 194, 88, 0.18)', color: gold, fontSize: 11, fontWeight: 700 }}>
                  Q
                </span>
                <span>{activeStop.question}</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 600, color: '#F5DC89' }}>
                <span style={{ padding: '1px 6px', borderRadius: 4, background: 'rgba(91, 183, 173, 0.2)', color: '#7FE0D5', fontSize: 11, fontWeight: 700 }}>
                  A
                </span>
                <span>{activeStop.answer}</span>
              </span>
            </motion.div>
          )
        })()}
      </AnimatePresence>
    </div>
  )
}
