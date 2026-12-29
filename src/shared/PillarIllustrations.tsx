import { BookOpenText, Briefcase, ChalkboardTeacher, GraduationCap, Wrench } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { EASE, gold, green, greenDeep } from './theme'

export type PillarKind = 0 | 1 | 2

export function PillarsHeaderBridge() {
  const nodes = [
    { label: 'Learn', Icon: GraduationCap },
    { label: 'Teach', Icon: ChalkboardTeacher },
    { label: 'Hire', Icon: Briefcase },
  ]
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        marginBottom: 12,
        flexWrap: 'wrap',
      }}
    >
      {nodes.map((node, idx) => {
        const Icon = node.Icon
        return (
          <div key={node.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.82)',
                border: '1px solid rgba(150,110,27,0.2)',
                fontSize: 12.5,
                fontWeight: 700,
                color: green,
              }}
            >
              <Icon size={14} weight="duotone" style={{ color: '#966E1B' }} />
              <span>{node.label}</span>
            </span>
            {idx < nodes.length - 1 && (
              <span
                style={{
                  width: 18,
                  height: 2,
                  borderRadius: 2,
                  background: 'rgba(150,110,27,0.35)',
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

export function PillarIconChip({ index }: { index: PillarKind }) {
  const icons = [ChalkboardTeacher, Wrench, BookOpenText]
  const Icon = icons[index]
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 34,
        height: 34,
        borderRadius: 8,
        background: index === 1 ? '#0A3D37' : '#FFFFFF',
        color: index === 1 ? gold : '#966E1B',
        border: index === 1 ? '1px solid rgba(230,194,88,0.35)' : '1px solid rgba(10,61,55,0.12)',
        flex: 'none',
      }}
    >
      <Icon size={18} weight="duotone" />
    </span>
  )
}

export function PillarIllustration({ index }: { index: PillarKind }) {
  if (index === 0) {
    return (
      <div
        aria-hidden="true"
        style={{
          marginBottom: 18,
          borderRadius: 8,
          overflow: 'hidden',
          background: '#083731',
          border: '1px solid rgba(10,61,55,0.12)',
        }}
      >
        <svg viewBox="0 0 360 156" style={{ display: 'block', width: '100%', height: 'auto' }}>
          <defs>
            <linearGradient id="pl-exp-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B4740" />
              <stop offset="100%" stopColor="#062723" />
            </linearGradient>
          </defs>
          <rect width="360" height="156" fill="url(#pl-exp-bg)" />

          <motion.circle
            cx="180"
            cy="78"
            r="56"
            fill="none"
            stroke="rgba(230,194,88,0.22)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '180px 78px' }}
          />
          <circle cx="180" cy="78" r="36" fill="none" stroke="rgba(91,183,173,0.18)" strokeWidth="1" />

          <g transform="translate(36 28)">
            <rect x="0" y="0" width="96" height="100" rx="8" fill="#0D4B43" stroke={gold} strokeWidth="1.4" />
            <circle cx="48" cy="38" r="18" fill="#176B61" stroke={gold} strokeWidth="1.4" />
            <circle cx="48" cy="33" r="7" fill="#E6C258" />
            <path d="M 35 52 C 37 43 59 43 61 52" fill="#E6C258" />
            <rect x="18" y="66" width="60" height="8" rx="4" fill="rgba(255,255,255,0.86)" />
            <rect x="26" y="80" width="44" height="6" rx="2" fill="rgba(230,194,88,0.68)" />
            <circle cx="84" cy="14" r="10" fill={gold} />
            <path d="M 80 14 L 83 17 L 89 11" fill="none" stroke={greenDeep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          <g transform="translate(228 28)">
            <rect x="0" y="0" width="96" height="100" rx="8" fill="#0B423B" stroke="#5BB7AD" strokeWidth="1.4" />
            <circle cx="48" cy="38" r="18" fill="#135850" stroke="#6EC5BC" strokeWidth="1.4" />
            <circle cx="48" cy="33" r="7" fill="#D9F0EC" />
            <path d="M 35 52 C 37 43 59 43 61 52" fill="#D9F0EC" />
            <rect x="18" y="66" width="60" height="8" rx="4" fill="rgba(220,242,238,0.8)" />
            <rect x="28" y="80" width="40" height="6" rx="2" fill="rgba(110,197,188,0.62)" />
          </g>

          <path d="M 136 78 L 224 78" stroke="rgba(230,194,88,0.45)" strokeWidth="2" strokeDasharray="4 4" />
          <motion.circle
            cy="78"
            r="5"
            fill={gold}
            animate={{ cx: [142, 218, 142] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <rect x="150" y="20" width="60" height="22" rx="4" fill="#FBF9F4" />
          <text x="180" y="34.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={greenDeep} fontFamily="'Figtree', sans-serif">
            1 : 1 Live
          </text>
          <rect x="148" y="114" width="64" height="20" rx="4" fill="rgba(230,194,88,0.18)" stroke={gold} strokeWidth="1" />
          <text x="180" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F5DC89" fontFamily="'Figtree', sans-serif">
            Webinars
          </text>
        </svg>
      </div>
    )
  }

  if (index === 1) {
    const waveHeights = [14, 24, 34, 18, 30, 22, 36, 16, 28, 20]
    return (
      <div
        aria-hidden="true"
        style={{
          marginBottom: 18,
          borderRadius: 8,
          overflow: 'hidden',
          background: '#07322D',
          border: '1px solid rgba(10,61,55,0.14)',
        }}
      >
        <svg viewBox="0 0 360 156" style={{ display: 'block', width: '100%', height: 'auto' }}>
          <defs>
            <linearGradient id="pl-tool-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0A3F39" />
              <stop offset="100%" stopColor="#062521" />
            </linearGradient>
          </defs>
          <rect width="360" height="156" fill="url(#pl-tool-bg)" />

          <g transform="translate(24 20)">
            <rect x="0" y="0" width="166" height="116" rx="8" fill="#0D4B44" stroke="#5BB7AD" strokeWidth="1.4" />
            <rect x="14" y="14" width="76" height="16" rx="4" fill="rgba(230,194,88,0.2)" />
            <text x="22" y="25.5" fontSize="10" fontWeight="700" fill="#F5DC89" fontFamily="'Figtree', sans-serif">
              CALL REVIEW
            </text>
            <circle cx="146" cy="22" r="5" fill={gold} />

            {waveHeights.map((h, idx) => (
              <motion.rect
                key={idx}
                x={16 + idx * 14}
                width="7"
                rx="2"
                fill={idx % 2 === 0 ? gold : '#6EC5BC'}
                animate={{
                  height: [h * 0.65, h, h * 0.72],
                  y: [74 - h * 0.65, 74 - h, 74 - h * 0.72],
                }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  delay: idx * 0.1,
                  ease: 'easeInOut',
                }}
              />
            ))}

            <rect x="14" y="88" width="138" height="14" rx="4" fill="rgba(255,255,255,0.1)" />
            <motion.rect
              x="14"
              y="88"
              height="14"
              rx="4"
              fill={gold}
              animate={{ width: [78, 122, 78] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>

          <g transform="translate(204 20)">
            <rect x="0" y="0" width="132" height="52" rx="8" fill="#FBF9F4" />
            <text x="14" y="22" fontSize="10" fontWeight="700" fill="#966E1B" fontFamily="'Figtree', sans-serif">
              SALES PLANNER
            </text>
            <rect x="14" y="32" width="30" height="8" rx="4" fill="#0A3D37" />
            <rect x="48" y="32" width="30" height="8" rx="4" fill="#1F7A70" />
            <rect x="82" y="32" width="36" height="8" rx="4" fill={gold} />

            <rect x="0" y="64" width="132" height="52" rx="8" fill="#0D4B44" stroke={gold} strokeWidth="1.4" />
            <text x="14" y="85" fontSize="10" fontWeight="700" fill="#FFFFFF" fontFamily="'Figtree', sans-serif">
              MOCK SCORE
            </text>
            <motion.text
              x="118"
              y="87"
              textAnchor="end"
              fontSize="14"
              fontWeight="700"
              fill={gold}
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              fontFamily="'Figtree', sans-serif"
            >
              94%
            </motion.text>
            <rect x="14" y="96" width="104" height="7" rx="4" fill="rgba(255,255,255,0.16)" />
            <rect x="14" y="96" width="96" height="7" rx="4" fill={gold} />
          </g>
        </svg>
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      style={{
        marginBottom: 18,
        borderRadius: 8,
        overflow: 'hidden',
        background: '#0A3D37',
        border: '1px solid rgba(10,61,55,0.12)',
      }}
    >
      <svg viewBox="0 0 360 156" style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="pl-cnt-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#104F48" />
            <stop offset="100%" stopColor="#072D28" />
          </linearGradient>
        </defs>
        <rect width="360" height="156" fill="url(#pl-cnt-bg)" />

        <rect x="26" y="24" width="104" height="112" rx="8" fill="#0D4B43" stroke="#5BB7AD" strokeWidth="1.2" />
        <rect x="40" y="40" width="76" height="10" rx="4" fill="rgba(230,194,88,0.85)" />
        <rect x="40" y="58" width="60" height="7" rx="2" fill="rgba(255,255,255,0.65)" />
        <rect x="40" y="72" width="72" height="7" rx="2" fill="rgba(255,255,255,0.45)" />
        <rect x="40" y="86" width="52" height="7" rx="2" fill="rgba(110,197,188,0.65)" />
        <rect x="40" y="106" width="76" height="16" rx="4" fill="rgba(230,194,88,0.18)" stroke={gold} strokeWidth="1" />
        <text x="78" y="118" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#F5DC89" fontFamily="'Figtree', sans-serif">
          WHY IT WORKS
        </text>

        <line x1="176" y1="38" x2="176" y2="122" stroke="rgba(230,194,88,0.4)" strokeWidth="2" strokeDasharray="3 3" />
        <motion.circle
          cx="176"
          r="5"
          fill={gold}
          animate={{ cy: [36, 78, 120, 36] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: EASE }}
        />

        {[
          { y: 20, label: 'Pattern', pillBg: '#12554D', stroke: '#6EC5BC', accent: '#6EC5BC' },
          { y: 62, label: 'Reason', pillBg: '#145D54', stroke: gold, accent: gold },
          { y: 104, label: 'Fix', pillBg: '#FBF9F4', stroke: gold, accent: greenDeep },
        ].map((step) => (
          <g key={step.label} transform={`translate(196 ${step.y})`}>
            <rect
              x="0"
              y="0"
              width="138"
              height="32"
              rx="8"
              fill={step.pillBg}
              stroke={step.stroke}
              strokeWidth="1.2"
            />
            <circle cx="18" cy="16" r="5" fill={step.accent} />
            <text
              x="32"
              y="20"
              fontSize="12"
              fontWeight="700"
              fill={step.label === 'Fix' ? greenDeep : '#FFFFFF'}
              fontFamily="'Figtree', sans-serif"
            >
              {step.label}
            </text>
          </g>
        ))}

        <motion.g
          animate={{ x: [0, 6, 0], y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          transform="translate(112 96)"
        >
          <circle cx="18" cy="18" r="14" fill="#FBF9F4" stroke={gold} strokeWidth="2" />
          <circle cx="18" cy="18" r="7" fill="none" stroke={greenDeep} strokeWidth="1.8" />
          <line x1="23" y1="23" x2="29" y2="29" stroke={greenDeep} strokeWidth="2.4" strokeLinecap="round" />
        </motion.g>
      </svg>
    </div>
  )
}
