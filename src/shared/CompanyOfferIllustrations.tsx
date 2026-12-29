import {
  ChalkboardTeacher,
  ChartLineUp,
  Handshake,
  TrendUp,
  UserCheck,
  UsersThree,
} from '@phosphor-icons/react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { EASE, gold, green, greenDeep } from './theme'

export function CompanyOfferIconChip({ index }: { index: number }) {
  const Icon = index === 0 ? UsersThree : TrendUp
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
        background: index === 0 ? '#FFFFFF' : '#0A3D37',
        color: index === 0 ? '#966E1B' : gold,
        border: index === 0 ? '1px solid rgba(150,110,27,0.22)' : '1px solid rgba(230,194,88,0.35)',
        flex: 'none',
      }}
    >
      <Icon size={18} weight="duotone" />
    </span>
  )
}

const linkIcons: Record<string, ReactNode> = {
  'Hire an Employee': <UserCheck size={17} weight="duotone" />,
  'Hire a Channel Partner': <Handshake size={17} weight="duotone" />,
  'Hire a Trainer': <ChalkboardTeacher size={17} weight="duotone" />,
  'Improve Team Performance': <ChartLineUp size={17} weight="duotone" />,
}

export function CompanyLinkBadge({ label }: { label: string }) {
  const icon = linkIcons[label]
  if (!icon) return null
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 28,
        height: 28,
        borderRadius: 4,
        background: 'rgba(255,255,255,0.85)',
        border: '1px solid rgba(10,61,55,0.12)',
        color: green,
        flex: 'none',
      }}
    >
      {icon}
    </span>
  )
}

export function CompanyOfferIllustration({ index }: { index: number }) {
  if (index === 0) {
    const cards = [
      { x: 24, role: 'Employee', tag: 'Practiced', delay: 0 },
      { x: 174, role: 'Channel Partner', tag: 'Project-ready', delay: 0.25 },
      { x: 324, role: 'Trainer', tag: 'Verified', delay: 0.5 },
    ]
    return (
      <div
        aria-hidden="true"
        style={{
          marginBottom: 20,
          borderRadius: 8,
          overflow: 'hidden',
          background: '#083731',
          border: '1px solid rgba(10,61,55,0.14)',
        }}
      >
        <svg viewBox="0 0 480 156" style={{ display: 'block', width: '100%', height: 'auto' }}>
          <defs>
            <linearGradient id="co-hire-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0C4942" />
              <stop offset="100%" stopColor="#062723" />
            </linearGradient>
          </defs>
          <rect width="480" height="156" fill="url(#co-hire-bg)" />

          <line x1="90" y1="84" x2="390" y2="84" stroke="rgba(230,194,88,0.28)" strokeWidth="2" strokeDasharray="4 4" />
          <motion.circle
            cy="84"
            r="4.5"
            fill={gold}
            animate={{ cx: [90, 240, 390, 90] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {cards.map((card, idx) => (
            <g key={card.role} transform={`translate(${card.x} 28)`}>
              <motion.rect
                x="0"
                y="0"
                width="132"
                height="104"
                rx="8"
                fill="#0D4B43"
                strokeWidth="1.4"
                animate={{
                  stroke: idx === 1 ? [gold, '#6EC5BC', gold] : ['#5BB7AD', gold, '#5BB7AD'],
                }}
                transition={{ duration: 4.2, delay: card.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle cx="40" cy="34" r="16" fill="#155D54" stroke={gold} strokeWidth="1.2" />
              <circle cx="40" cy="29" r="5.5" fill="#F5DC89" />
              <path d="M 30 45 C 32 37 48 37 50 45" fill="#F5DC89" />
              <circle cx="108" cy="20" r="10" fill={gold} />
              <path
                d="M 104 20 L 107 23 L 113 17"
                fill="none"
                stroke={greenDeep}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="14"
                y="70"
                fontSize="12"
                fontWeight="700"
                fill="#FFFFFF"
                fontFamily="'Figtree', sans-serif"
              >
                {card.role}
              </text>
              <rect x="14" y="80" width="84" height="14" rx="4" fill="rgba(230,194,88,0.18)" />
              <text
                x="56"
                y="90.5"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#F5DC89"
                fontFamily="'Figtree', sans-serif"
              >
                {card.tag}
              </text>
            </g>
          ))}
        </svg>
      </div>
    )
  }

  const barHeights = [28, 42, 56, 74, 92]
  return (
    <div
      aria-hidden="true"
      style={{
        marginBottom: 20,
        borderRadius: 8,
        overflow: 'hidden',
        background: '#07322D',
        border: '1px solid rgba(10,61,55,0.14)',
      }}
    >
      <svg viewBox="0 0 480 156" style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="co-perf-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B443D" />
            <stop offset="100%" stopColor="#062521" />
          </linearGradient>
        </defs>
        <rect width="480" height="156" fill="url(#co-perf-bg)" />

        <g transform="translate(24 22)">
          <rect x="0" y="0" width="212" height="112" rx="8" fill="#0D4B43" stroke="#5BB7AD" strokeWidth="1.2" />
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#CFE7E3" fontFamily="'Figtree', sans-serif">
            UNIFIED TEAM PITCH
          </text>
          {[0, 1, 2].map((memberIdx) => (
            <g key={memberIdx} transform={`translate(${18 + memberIdx * 62} 40)`}>
              <circle cx="24" cy="18" r="14" fill="#155D54" stroke={gold} strokeWidth="1.4" />
              <circle cx="24" cy="14" r="5" fill="#F5DC89" />
              <path d="M 15 28 C 17 21 31 21 33 28" fill="#F5DC89" />
              <rect x="6" y="38" width="36" height="8" rx="4" fill="rgba(230,194,88,0.86)" />
            </g>
          ))}
          <motion.rect
            x="16"
            y="92"
            height="6"
            rx="2"
            fill={gold}
            animate={{ width: [92, 180, 92] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>

        <g transform="translate(254 22)">
          <rect x="0" y="0" width="202" height="112" rx="8" fill="#052521" stroke={gold} strokeWidth="1.4" />
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#F5DC89" fontFamily="'Figtree', sans-serif">
            TEAM PERFORMANCE
          </text>
          <rect x="148" y="11" width="40" height="18" rx="4" fill="#FBF9F4" />
          <text x="168" y="23.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={greenDeep} fontFamily="'Figtree', sans-serif">
            +38%
          </text>

          {barHeights.map((h, idx) => (
            <motion.rect
              key={idx}
              x={22 + idx * 34}
              width="20"
              rx="4"
              fill={idx >= 3 ? gold : '#5BB7AD'}
              animate={{
                height: [h * 0.72, h, h * 0.78],
                y: [100 - h * 0.72, 100 - h, 100 - h * 0.78],
              }}
              transition={{ duration: 2.8, delay: idx * 0.14, repeat: Infinity, ease: EASE }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
