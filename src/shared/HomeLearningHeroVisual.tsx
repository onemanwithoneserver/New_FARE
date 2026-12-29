import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { pickRandomSubset } from './randomSelection'
import { EASE, gold, greenDeep } from './theme'

interface BubbleTile {
  id: number
  x: number
  y: number
  line1: number
  line2: number
}

const ROW_PITCH = 96
const ROWS = 6
const LOOP_HEIGHT = ROW_PITCH * ROWS

const bubbleGrid: BubbleTile[] = Array.from({ length: ROWS }, (_, row) =>
  Array.from({ length: 6 }, (_, col) => {
    const id = row * 6 + col
    const staggerX = (row % 2) * 82
    return {
      id,
      x: 16 + col * 166 + staggerX,
      y: row * ROW_PITCH + ((col % 2) * 14 - 7),
      line1: 54 + ((id * 13) % 24),
      line2: 36 + ((id * 17) % 22),
    }
  }),
).flat()

const towerWindows: { x: number; y: number; w: number; h: number; delay: number }[] = [
  { x: 92, y: 26, w: 9, h: 7, delay: 0.04 },
  { x: 105, y: 26, w: 9, h: 7, delay: 0.08 },
  { x: 118, y: 26, w: 9, h: 7, delay: 0.12 },
  { x: 92, y: 38, w: 9, h: 7, delay: 0.16 },
  { x: 105, y: 38, w: 9, h: 7, delay: 0.2 },
  { x: 118, y: 38, w: 9, h: 7, delay: 0.24 },
  { x: 92, y: 50, w: 9, h: 7, delay: 0.28 },
  { x: 105, y: 50, w: 9, h: 7, delay: 0.32 },
  { x: 118, y: 50, w: 9, h: 7, delay: 0.36 },
  { x: 92, y: 62, w: 9, h: 7, delay: 0.4 },
  { x: 105, y: 62, w: 9, h: 7, delay: 0.44 },
  { x: 118, y: 62, w: 9, h: 7, delay: 0.48 },
  { x: 92, y: 74, w: 9, h: 7, delay: 0.52 },
  { x: 105, y: 74, w: 9, h: 7, delay: 0.56 },
  { x: 118, y: 74, w: 9, h: 7, delay: 0.6 },
]

function SpeechBubbleShape({
  tile,
  answered,
  delay = 0,
}: {
  tile: BubbleTile
  answered: boolean
  delay?: number
}) {
  return (
    <g transform={`translate(${tile.x} ${tile.y})`}>
      <motion.rect
        x="0"
        y="0"
        width="116"
        height="54"
        rx="8"
        initial={false}
        animate={{
          fill: answered ? 'rgba(230, 194, 88, 0.06)' : 'rgba(255, 255, 255, 0.015)',
          stroke: answered ? '#E6C258' : '#4E998F',
          strokeOpacity: answered ? 0.68 : 0.24,
        }}
        transition={{ duration: 0.45, delay, ease: EASE }}
        strokeWidth={answered ? 1.4 : 1}
      />
      <motion.path
        d="M 16 53 L 13 65 L 30 53"
        initial={false}
        animate={{
          fill: answered ? '#0B3E38' : '#093832',
          stroke: answered ? '#E6C258' : '#4E998F',
          strokeOpacity: answered ? 0.68 : 0.24,
        }}
        transition={{ duration: 0.45, delay, ease: EASE }}
        strokeWidth={answered ? 1.4 : 1}
        strokeLinejoin="round"
      />
      <motion.line
        x1="15"
        y1="20"
        x2={15 + tile.line1}
        y2="20"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={false}
        animate={{
          stroke: answered ? '#E6C258' : '#58A39A',
          strokeOpacity: answered ? 0.68 : 0.22,
        }}
        transition={{ duration: 0.4, delay }}
      />
      <motion.line
        x1="15"
        y1="32"
        x2={15 + tile.line2}
        y2="32"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={false}
        animate={{
          stroke: answered ? '#E6C258' : '#58A39A',
          strokeOpacity: answered ? 0.52 : 0.18,
        }}
        transition={{ duration: 0.4, delay }}
      />
      <motion.g
        initial={false}
        animate={{
          scale: answered ? 1 : 0.65,
          opacity: answered ? 1 : 0,
        }}
        transition={{ duration: 0.3, delay: delay + 0.05, ease: EASE }}
        style={{ transformOrigin: '112px 4px' }}
      >
        <circle cx="112" cy="4" r="8" fill="#E6C258" />
        <path
          d="M 108.5 4.2 L 111 6.7 L 115.5 2"
          fill="none"
          stroke={greenDeep}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </g>
  )
}

export function HomeSpeechBubbleBackdrop({
  selectedIds,
  allAnswered,
}: {
  selectedIds: Set<number>
  allAnswered: boolean
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: '25%',
        right: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.28) 24%, rgba(0,0,0,0.68) 60%, rgba(0,0,0,0.85) 100%)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.28) 24%, rgba(0,0,0,0.68) 60%, rgba(0,0,0,0.85) 100%)',
      }}
    >
      <svg
        viewBox="0 0 980 576"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        <g transform="rotate(-10 490 288)">
          <motion.g
            animate={{ y: [0, -LOOP_HEIGHT] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          >
            {[0, LOOP_HEIGHT].map((offsetY) => (
              <g key={offsetY} transform={`translate(0 ${offsetY})`}>
                {bubbleGrid.map((tile) => {
                  const answered = allAnswered || selectedIds.has(tile.id)
                  const waveDelay = allAnswered ? (tile.id % 12) * 0.035 : 0
                  return (
                    <SpeechBubbleShape
                      key={`${offsetY}-${tile.id}`}
                      tile={tile}
                      answered={answered}
                      delay={waveDelay}
                    />
                  )
                })}
              </g>
            ))}
          </motion.g>
        </g>
      </svg>
    </div>
  )
}

export function FareLearningHeroExperience() {
  const [step, setStep] = useState(0)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set([1, 5, 10, 14, 19, 23, 28, 31, 34]))

  useEffect(() => {
    let tick = 0
    const sequence = [0, 1, 2, 3, 3]
    const interval = window.setInterval(() => {
      tick = (tick + 1) % sequence.length
      const nextStep = sequence[tick]
      if (tick === 0) {
        const nextFew = pickRandomSubset(bubbleGrid.length, 0.28)
        setSelectedIds(new Set(nextFew))
      } else if (nextStep === 1 || nextStep === 2) {
        const targetRatio = nextStep === 1 ? 0.5 : 0.75
        setSelectedIds(new Set(pickRandomSubset(bubbleGrid.length, targetRatio)))
      }
      setStep(nextStep)
    }, 1150)

    return () => {
      window.clearInterval(interval)
    }
  }, [])

  const allAnswered = step === 3
  const answeredPct = (step + 1) * 25

  return {
    selectedIds,
    allAnswered,
    illustration: (
      <div style={{ position: 'relative', width: '100%' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '4% 4% 8%',
            background: 'radial-gradient(circle at 52% 48%, rgba(230,194,88,0.18) 0%, rgba(27,118,107,0.16) 54%, transparent 78%)',
            filter: 'blur(26px)',
            pointerEvents: 'none',
          }}
        />

        <svg
          role="img"
          aria-label="Illustration of learning Real Estate skills with FARE until every customer question is answered"
          viewBox="0 0 600 440"
          style={{ display: 'block', width: '100%', height: 'auto', overflow: 'visible', position: 'relative', zIndex: 1 }}
        >
          <defs>
            <linearGradient id="hl-stage" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#083630" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#05221E" stopOpacity="0.99" />
            </linearGradient>
            <linearGradient id="hl-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0C4841" />
              <stop offset="100%" stopColor="#072D28" />
            </linearGradient>
            <linearGradient id="hl-tower" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#145A52" />
              <stop offset="100%" stopColor="#0A3933" />
            </linearGradient>
            <linearGradient id="hl-gold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E6C258" />
              <stop offset="100%" stopColor="#F5DC89" />
            </linearGradient>
            <clipPath id="hl-prog-clip">
              <rect x="16" y="42" width="228" height="8" rx="4" />
            </clipPath>
          </defs>

          <ellipse cx="300" cy="412" rx="236" ry="20" fill="rgba(4, 24, 21, 0.56)" />

          <rect
            x="20"
            y="62"
            width="560"
            height="328"
            rx="8"
            fill="url(#hl-stage)"
            stroke={allAnswered ? 'rgba(230, 194, 88, 0.44)' : 'rgba(143, 199, 190, 0.32)'}
            strokeWidth="1.5"
          />

          <rect x="20" y="62" width="560" height="44" rx="8" fill="#05221E" />
          <line x1="20" y1="106" x2="580" y2="106" stroke="rgba(143, 199, 190, 0.2)" strokeWidth="1" />
          <circle cx="44" cy="84" r="5" fill="#E6C258" />
          <circle cx="62" cy="84" r="5" fill="#5BB7AD" />
          <circle cx="80" cy="84" r="5" fill="rgba(255,255,255,0.28)" />
          <text x="100" y="88" fontSize="11.5" fontWeight="700" letterSpacing="1.2" fill="#CFE7E3" fontFamily="'Figtree', sans-serif">
            FARE REAL ESTATE HUB
          </text>
          <rect
            x="456"
            y="72"
            width="106"
            height="24"
            rx="4"
            fill={allAnswered ? 'rgba(230,194,88,0.2)' : 'rgba(91,183,173,0.16)'}
            stroke={allAnswered ? '#E6C258' : '#5BB7AD'}
            strokeWidth="1"
          />
          <text
            x="509"
            y="88"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill={allAnswered ? '#F5DC89' : '#DDF3EF'}
            fontFamily="'Figtree', sans-serif"
          >
            {allAnswered ? 'All Answered' : 'Skill Training'}
          </text>

          <g transform="translate(42 124)">
            <rect x="0" y="0" width="234" height="244" rx="8" fill="url(#hl-sky)" stroke="rgba(143,199,190,0.28)" strokeWidth="1.2" />

            <rect x="14" y="14" width="206" height="114" rx="8" fill="#093B35" stroke="rgba(143,199,190,0.24)" strokeWidth="1" />
            <circle cx="182" cy="40" r="14" fill="rgba(230, 194, 88, 0.14)" />
            <circle cx="182" cy="40" r="6" fill="rgba(230, 194, 88, 0.42)" />

            <rect x="44" y="54" width="32" height="62" rx="2" fill="#0B433D" stroke="#5BB7AD" strokeWidth="1.2" />
            <rect x="50" y="62" width="8" height="6" rx="2" fill="#5BB7AD" fillOpacity="0.6" />
            <rect x="62" y="62" width="8" height="6" rx="2" fill={gold} fillOpacity="0.75" />
            <rect x="50" y="74" width="8" height="6" rx="2" fill={gold} fillOpacity="0.75" />
            <rect x="62" y="74" width="8" height="6" rx="2" fill="#5BB7AD" fillOpacity="0.6" />
            <rect x="50" y="86" width="8" height="6" rx="2" fill="#5BB7AD" fillOpacity="0.6" />
            <rect x="62" y="86" width="8" height="6" rx="2" fill={gold} fillOpacity="0.75" />

            <line x1="110" y1="6" x2="110" y2="14" stroke={gold} strokeWidth="2" strokeLinecap="round" />
            <rect x="84" y="18" width="52" height="98" rx="4" fill="url(#hl-tower)" stroke={gold} strokeWidth="1.8" />
            {towerWindows.map((win, idx) => {
              const lit = allAnswered || idx % 3 === 0
              return (
                <motion.rect
                  key={`${win.x}-${win.y}`}
                  x={win.x}
                  y={win.y}
                  width={win.w}
                  height={win.h}
                  rx="2"
                  initial={false}
                  animate={{
                    fill: lit ? '#E6C258' : '#5BB7AD',
                    fillOpacity: lit ? 0.92 : 0.35,
                  }}
                  transition={{ duration: 0.35, delay: allAnswered ? win.delay : 0 }}
                />
              )
            })}
            <rect x="102" y="92" width="16" height="24" rx="2" fill="#062824" stroke={gold} strokeWidth="1.4" />

            <rect x="140" y="42" width="44" height="74" rx="4" fill="#0D4B44" stroke="#6EC5BC" strokeWidth="1.4" />
            {[52, 66, 80, 94].map((wy, rowIdx) => (
              <g key={wy}>
                <rect x="147" y={wy} width="12" height="7" rx="2" fill={allAnswered || rowIdx % 2 === 0 ? gold : '#5BB7AD'} fillOpacity={allAnswered || rowIdx % 2 === 0 ? 0.88 : 0.45} />
                <rect x="163" y={wy} width="12" height="7" rx="2" fill={allAnswered || rowIdx === 1 ? gold : '#5BB7AD'} fillOpacity={allAnswered || rowIdx === 1 ? 0.88 : 0.45} />
              </g>
            ))}
            <line x1="30" y1="116" x2="198" y2="116" stroke={gold} strokeWidth="1.6" strokeLinecap="round" />

            <rect x="14" y="138" width="98" height="92" rx="8" fill="#093B35" stroke="rgba(143,199,190,0.24)" strokeWidth="1" />
            <path d="M 38 176 L 63 156 L 88 176" fill="none" stroke={gold} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="44" y="176" width="38" height="36" rx="2" fill="#12534C" stroke="#6EC5BC" strokeWidth="1.5" />
            <rect x="57" y="191" width="12" height="21" rx="2" fill={gold} fillOpacity="0.88" />
            <rect x="48" y="182" width="7" height="7" rx="2" fill={allAnswered ? gold : '#5BB7AD'} />
            <rect x="71" y="182" width="7" height="7" rx="2" fill={allAnswered ? gold : '#5BB7AD'} />

            <rect x="122" y="138" width="98" height="92" rx="8" fill="#093B35" stroke="rgba(143,199,190,0.24)" strokeWidth="1" />
            <path d="M 140 202 L 156 178 L 202 178 L 186 202 Z" fill="#12534C" stroke="#6EC5BC" strokeWidth="1.4" strokeLinejoin="round" />
            <line x1="171" y1="178" x2="162" y2="202" stroke={gold} strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="148" y1="190" x2="194" y2="190" stroke={gold} strokeWidth="1.2" strokeDasharray="3 2" />
            <path d="M 171 154 C 164 154 159 159 159 166 C 159 175 171 187 171 187 C 171 187 183 175 183 166 C 183 159 178 154 171 154 Z" fill={gold} />
            <circle cx="171" cy="166" r="4" fill={greenDeep} />
          </g>

          <g transform="translate(294 124)">
            {[
              { label: 'Site & Location', tag: 'Mastered', stepLabel: '01', y: 0 },
              { label: 'Price Objections', tag: 'Answered', stepLabel: '02', y: 58 },
              { label: 'RERA & Approvals', tag: 'Answered', stepLabel: '03', y: 116 },
              { label: 'Client Closing', tag: 'Answered', stepLabel: '04', y: 174 },
            ].map((item, idx) => {
              const rowLit = idx <= step
              const isCurrent = idx === step
              return (
                <g key={item.label} transform={`translate(0 ${item.y})`}>
                  <motion.g
                    initial={false}
                    animate={{
                      y: isCurrent ? [0, -6, 0] : 0,
                      scale: isCurrent ? 1.02 : rowLit ? 1 : 0.995,
                    }}
                    transition={{ duration: 0.42, ease: EASE }}
                    style={{ transformOrigin: '132px 24px' }}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="264"
                      height="48"
                      rx="8"
                      fill={isCurrent ? 'rgba(230, 194, 88, 0.24)' : rowLit ? 'rgba(230, 194, 88, 0.14)' : '#0B3E38'}
                      stroke={rowLit ? gold : '#4C9B91'}
                      strokeWidth={isCurrent ? '2' : rowLit ? '1.5' : '1.2'}
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="11"
                      fill={rowLit ? gold : '#155C54'}
                      stroke={rowLit ? 'none' : '#5BB7AD'}
                      strokeWidth="1"
                    />
                    {rowLit ? (
                      <path
                        d="M 19.5 24 L 22.8 27.4 L 29 20.8"
                        fill="none"
                        stroke={greenDeep}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : (
                      <text
                        x="24"
                        y="28"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="700"
                        fill="#E5F2EF"
                        fontFamily="'Figtree', sans-serif"
                      >
                        {item.stepLabel}
                      </text>
                    )}
                    <text
                      x="44"
                      y="28.5"
                      fontSize="14.5"
                      fontWeight="700"
                      fill="#FFFFFF"
                      fontFamily="'Figtree', sans-serif"
                    >
                      {item.label}
                    </text>
                    {rowLit ? (
                      <text
                        x="248"
                        y="28"
                        textAnchor="end"
                        fontSize="11.5"
                        fontWeight="700"
                        fill="#F5DC89"
                        fontFamily="'Figtree', sans-serif"
                      >
                        {allAnswered ? 'Answered' : item.tag}
                      </text>
                    ) : (
                      <path
                        d="M 244 19 L 250 24 L 244 29"
                        fill="none"
                        stroke="#6EC5BC"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                  </motion.g>
                </g>
              )
            })}
          </g>

          <g transform="translate(12 4)">
            <motion.g
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="0" y="0" width="210" height="54" rx="8" fill="#FBF9F4" stroke="rgba(10,61,55,0.16)" strokeWidth="1.2" />
              <circle cx="27" cy="27" r="15" fill="#0A3D37" />
              <rect x="20" y="21" width="6" height="12" rx="2" fill="#E6C258" />
              <rect x="28" y="17" width="6" height="16" rx="2" fill="#F5DC89" />
              <text x="51" y="23" fontSize="10.5" fontWeight="700" letterSpacing="0.8" fill="#966E1B" fontFamily="'Figtree', sans-serif">
                LEARNING PATH
              </text>
              <text x="51" y="40" fontSize="13.5" fontWeight="700" fill="#0A3D37" fontFamily="'Figtree', sans-serif">
                {allAnswered ? 'All doubts cleared' : 'Practice -> Mastery'}
              </text>
            </motion.g>
          </g>

          <g transform="translate(316 360)">
            <motion.g
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <rect x="0" y="0" width="258" height="62" rx="8" fill="#05231F" stroke={gold} strokeWidth="1.6" />
              <text x="16" y="26" fontSize="12.5" fontWeight="700" fill="#FFFFFF" fontFamily="'Figtree', sans-serif">
                {allAnswered ? 'All questions answered' : 'Buyer questions answered'}
              </text>
              <rect
                x="190"
                y="10"
                width="54"
                height="24"
                rx="4"
                fill="rgba(230, 194, 88, 0.22)"
                stroke={gold}
                strokeWidth="1"
              />
              <text
                x="217"
                y="26"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#F5DC89"
                fontFamily="'Figtree', sans-serif"
              >
                {answeredPct}%
              </text>
              <rect x="16" y="42" width="228" height="8" rx="4" fill="rgba(255,255,255,0.16)" />
              <g clipPath="url(#hl-prog-clip)">
                <motion.rect
                  x="16"
                  y="42"
                  height="8"
                  fill="url(#hl-gold)"
                  initial={false}
                  animate={{ width: Math.round((228 * answeredPct) / 100) }}
                  transition={{ duration: 0.45, ease: EASE }}
                />
              </g>
            </motion.g>
          </g>
        </svg>
      </div>
    ),
  }
}
