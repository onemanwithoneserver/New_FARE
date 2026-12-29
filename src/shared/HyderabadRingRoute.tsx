import { motion } from 'motion/react'
import { BorderBeam } from './AnimatedUI'
import { gold, greenDeep } from './theme'

export interface RouteDistanceNode {
  label: string
  x: number
  y: number
  width: number
  textX: number
  textY: number
}

const hub = { x: 298, y: 204 }

const defaultAnchors: { cx: number; cy: number }[] = [
  { cx: 396, cy: 138 },
  { cx: 212, cy: 256 },
  { cx: 434, cy: 288 },
]

const orrPath =
  'M 148 168 C 176 78, 304 50, 398 86 C 474 116, 498 206, 462 280 C 426 346, 308 366, 214 334 C 146 310, 122 246, 148 168 Z'

const arterialCorridors = [
  'M 36 322 C 138 274, 218 242, 298 204 C 378 166, 444 128, 536 74',
  'M 118 24 C 194 98, 250 156, 298 204 C 350 256, 412 318, 488 380',
  'M 298 20 C 296 98, 298 152, 298 204 C 300 264, 304 322, 314 388',
]

export function HyderabadRingRouteVisual({ distances }: { distances: RouteDistanceNode[] }) {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 8,
        padding: 8,
        background: 'linear-gradient(145deg, rgba(255,255,255,0.11) 0%, rgba(6,38,34,0.72) 100%)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.16)',
        boxShadow: '0 32px 68px -22px rgba(2,16,14,0.74), 0 12px 28px -12px rgba(2,16,14,0.45)',
      }}
    >
      <BorderBeam duration={11} borderRadius={8} />
      <div
        style={{
          position: 'relative',
          borderRadius: 4,
          overflow: 'hidden',
          background: `radial-gradient(circle at 54% 50%, rgba(27,118,107,0.34) 0%, rgba(6,38,34,0.92) 72%)`,
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 560 400"
          style={{ display: 'block', width: '100%', height: 'auto', fontFamily: 'Figtree, sans-serif' }}
        >
          <defs>
            <radialGradient id="hrr-vignette" cx="50%" cy="50%" r="55%">
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <mask id="hrr-grid-mask">
              <rect width="560" height="400" fill="url(#hrr-vignette)" />
            </mask>
            <filter id="hrr-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g mask="url(#hrr-grid-mask)" stroke="#5BB7AD" strokeOpacity="0.22" strokeWidth="1">
            {[76, 152, 228, 304, 380, 456, 512].map((x) => (
              <path key={`vx-${x}`} d={`M${x} 0V400`} />
            ))}
            {[64, 132, 200, 268, 336].map((y) => (
              <path key={`hy-${y}`} d={`M0 ${y}H560`} />
            ))}
          </g>

          <g fill="none" strokeLinecap="round">
            {arterialCorridors.map((d, idx) => (
              <g key={d}>
                <path d={d} stroke="#8FC7BE" strokeOpacity="0.16" strokeWidth={idx === 0 ? 10 : 7} />
                {!reduced && (
                  <motion.path
                    d={d}
                    stroke={idx === 0 ? gold : '#5BB7AD'}
                    strokeOpacity="0.45"
                    strokeWidth="2"
                    strokeDasharray="10 24"
                    animate={{ strokeDashoffset: [0, -68] }}
                    transition={{ duration: 4.5 + idx * 1.1, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </g>
            ))}
          </g>

          <g fill="none">
            <path d={orrPath} stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="14" strokeLinejoin="round" />
            <path d={orrPath} stroke="#1B766B" strokeOpacity="0.65" strokeWidth="6" strokeLinejoin="round" />
            {!reduced ? (
              <motion.path
                d={orrPath}
                stroke={gold}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeDasharray="24 22"
                filter="url(#hrr-glow)"
                animate={{ strokeDashoffset: [0, -184] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              />
            ) : (
              <path d={orrPath} stroke={gold} strokeWidth="2.4" strokeDasharray="18 14" />
            )}
          </g>

          {!reduced && (
            <g>
              <motion.circle
                cx={hub.x}
                cy={hub.y}
                r="42"
                fill="none"
                stroke={gold}
                strokeWidth="1.5"
                animate={{ r: [32, 138], opacity: [0.55, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx={hub.x}
                cy={hub.y}
                r="42"
                fill="none"
                stroke="#5BB7AD"
                strokeWidth="1.3"
                animate={{ r: [32, 165], opacity: [0.45, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, delay: 2.1, ease: 'easeOut' }}
              />
            </g>
          )}

          <motion.g
            style={{ originX: `${hub.x}px`, originY: `${hub.y}px` }}
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx={hub.x} cy={hub.y} r="62" fill="rgba(230,194,88,0.08)" stroke={gold} strokeOpacity="0.88" strokeDasharray="5 8" />
          </motion.g>
          <motion.g
            style={{ originX: `${hub.x}px`, originY: `${hub.y}px` }}
            animate={reduced ? undefined : { rotate: -360 }}
            transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx={hub.x} cy={hub.y} r="108" fill="none" stroke={gold} strokeOpacity="0.5" strokeDasharray="4 9" />
          </motion.g>

          {!reduced ? (
            <motion.g
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d={`M${hub.x} ${hub.y + 24}c-20-25-28-38-28-52a28 28 0 0 1 56 0c0 14-8 27-28 52z`}
                fill={gold}
                filter="url(#hrr-glow)"
              />
              <circle cx={hub.x} cy={hub.y - 28} r="10" fill={greenDeep} />
            </motion.g>
          ) : (
            <g>
              <path d={`M${hub.x} ${hub.y + 24}c-20-25-28-38-28-52a28 28 0 0 1 56 0c0 14-8 27-28 52z`} fill={gold} />
              <circle cx={hub.x} cy={hub.y - 28} r="10" fill={greenDeep} />
            </g>
          )}

          {distances.map((d, i) => {
            const anchor = defaultAnchors[i] ?? { cx: d.textX - 18, cy: d.textY }
            return (
              <g key={d.label}>
                <path
                  d={`M${anchor.cx} ${anchor.cy} L${d.x + 12} ${d.y + 17}`}
                  stroke={gold}
                  strokeOpacity="0.5"
                  strokeWidth="1.4"
                  strokeDasharray="3 4"
                />
                {!reduced && (
                  <motion.circle
                    cx={anchor.cx}
                    cy={anchor.cy}
                    r="8"
                    fill="none"
                    stroke={gold}
                    strokeWidth="1.4"
                    animate={{ r: [7, 17, 7], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.65, ease: 'easeInOut' }}
                  />
                )}
                <circle cx={anchor.cx} cy={anchor.cy} r="6" fill="#FFFFFF" stroke={greenDeep} strokeWidth="2" />
                <motion.g
                  animate={reduced ? undefined : { y: [0, -3, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, delay: i * 0.5, ease: 'easeInOut' }}
                >
                  <rect
                    x={d.x}
                    y={d.y}
                    width={d.width}
                    height="32"
                    rx="8"
                    fill="rgba(6, 38, 34, 0.88)"
                    stroke={gold}
                    strokeOpacity="0.46"
                    strokeWidth="1.2"
                  />
                  <text x={d.textX} y={d.textY - 1} textAnchor="middle" fontSize="15.5" fontWeight="600" fill="#FFFFFF">
                    {d.label}
                  </text>
                </motion.g>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
