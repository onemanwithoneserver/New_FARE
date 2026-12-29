import {
  ArrowRight,
  Buildings,
  Check,
  CheckCircle,
  GraduationCap,
  Handshake,
  MapPin,
  SealCheck,
  Tag,
} from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import heroArchitectureImg from '../assets/images/home/hero-architecture.jpg'
import { pickRandomSubset } from './randomSelection'
import { EASE, greenDeep } from './theme'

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

const skylineWindows = [
  { x: 78, y: 34, row: 0 },
  { x: 90, y: 34, row: 0 },
  { x: 102, y: 34, row: 0 },
  { x: 78, y: 46, row: 1 },
  { x: 90, y: 46, row: 1 },
  { x: 102, y: 46, row: 1 },
  { x: 78, y: 58, row: 2 },
  { x: 90, y: 58, row: 2 },
  { x: 102, y: 58, row: 2 },
  { x: 78, y: 70, row: 3 },
  { x: 90, y: 70, row: 3 },
  { x: 102, y: 70, row: 3 },
]

const learningTracks = [
  { label: 'Site & Location', tag: 'Mastered', stepLabel: '01', Icon: MapPin },
  { label: 'Price Objections', tag: 'Answered', stepLabel: '02', Icon: Tag },
  { label: 'RERA & Approvals', tag: 'Answered', stepLabel: '03', Icon: SealCheck },
  { label: 'Client Closing', tag: 'Answered', stepLabel: '04', Icon: Handshake },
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
        className="[transform-origin:112px_4px]"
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
      className="absolute top-0 bottom-0 left-[25%] right-0 overflow-hidden pointer-events-none [mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.28)_24%,rgba(0,0,0,0.68)_60%,rgba(0,0,0,0.85)_100%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.28)_24%,rgba(0,0,0,0.68)_60%,rgba(0,0,0,0.85)_100%)]"
    >
      <svg
        viewBox="0 0 980 576"
        preserveAspectRatio="xMidYMid slice"
        className="block w-full h-full"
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

function CenterTrackVisual({ step }: { step: number }) {
  if (step === 0) {
    return (
      <svg viewBox="0 0 210 116" className="w-full h-full block" aria-hidden="true">
        <g opacity="0.22" stroke="#5BB7AD" strokeWidth="0.9">
          <line x1="14" y1="98" x2="196" y2="98" />
          <line x1="14" y1="70" x2="196" y2="70" />
          <line x1="14" y1="42" x2="196" y2="42" />
        </g>
        <rect x="30" y="48" width="28" height="50" rx="2" fill="rgba(10,61,55,0.85)" stroke="#5BB7AD" strokeWidth="1.2" />
        <rect x="66" y="20" width="54" height="78" rx="4" fill="rgba(15,82,74,0.92)" stroke="#E6C258" strokeWidth="1.6" />
        <rect x="128" y="38" width="40" height="60" rx="2" fill="rgba(10,61,55,0.85)" stroke="#5BB7AD" strokeWidth="1.2" />
        <line x1="93" y1="10" x2="93" y2="20" stroke="#E6C258" strokeWidth="1.8" strokeLinecap="round" />
        {skylineWindows.map((win, idx) => (
          <motion.rect
            key={idx}
            x={win.x}
            y={win.y}
            width="7"
            height="6"
            rx="2"
            initial={{ fillOpacity: 0.25 }}
            animate={{ fill: win.row <= 2 ? '#E6C258' : '#5BB7AD', fillOpacity: win.row <= 2 ? 0.92 : 0.45 }}
            transition={{ duration: 0.35, delay: idx * 0.03 }}
          />
        ))}
        <motion.path
          d="M 22 92 C 62 90, 84 62, 120 60 C 148 58, 166 34, 184 26"
          fill="none"
          stroke="#E6C258"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -16] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          cx="184"
          cy="26"
          r="6"
          fill="#E6C258"
          animate={{ scale: [0.9, 1.25, 0.9] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </svg>
    )
  }

  if (step === 1) {
    return (
      <svg viewBox="0 0 210 116" className="w-full h-full block" aria-hidden="true">
        <line x1="20" y1="98" x2="190" y2="98" stroke="rgba(230,194,88,0.28)" strokeWidth="1.2" />
        <motion.g
          initial={{ x: -8, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.36, ease: 'easeOut' }}
        >
          <rect x="22" y="18" width="96" height="32" rx="6" fill="#FFFFFF" />
          <rect x="34" y="29" width="58" height="5" rx="2.5" fill="#0A3D37" />
          <rect x="34" y="38" width="38" height="4" rx="2" fill="rgba(10,61,55,0.36)" />
        </motion.g>
        <motion.g
          initial={{ x: 8, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.12, ease: 'easeOut' }}
        >
          <rect x="52" y="58" width="112" height="32" rx="6" fill="#61BEB4" />
          <rect x="64" y="69" width="72" height="5" rx="2.5" fill="#0A3D37" />
          <rect x="64" y="78" width="48" height="4" rx="2" fill="rgba(10,61,55,0.45)" />
        </motion.g>
        {[28, 46, 62].map((barH, idx) => (
          <motion.rect
            key={idx}
            x={146 + idx * 14}
            y={98 - barH}
            width="9"
            height={barH}
            rx="3"
            fill={idx === 2 ? '#E6C258' : '#5BB7AD'}
            initial={{ scaleY: 0.4 }}
            animate={{ scaleY: [0.75, 1, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.15 }}
            style={{ transformOrigin: `${150.5 + idx * 14}px 98px` }}
          />
        ))}
      </svg>
    )
  }

  if (step === 2) {
    return (
      <svg viewBox="0 0 210 116" className="w-full h-full block" aria-hidden="true">
        <g opacity="0.26" stroke="#5BB7AD" strokeWidth="1" fill="none">
          <rect x="20" y="18" width="76" height="78" rx="6" />
          <line x1="20" y1="44" x2="96" y2="44" />
          <line x1="20" y1="70" x2="96" y2="70" />
          <line x1="58" y1="18" x2="58" y2="96" />
        </g>
        <rect x="58" y="44" width="38" height="26" fill="rgba(230,194,88,0.18)" stroke="#E6C258" strokeWidth="1.2" />
        <motion.path
          d="M 88 57 L 116 57"
          stroke="#E6C258"
          strokeWidth="1.8"
          strokeDasharray="3 3"
          animate={{ strokeDashoffset: [0, -12] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.g
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <rect x="116" y="16" width="74" height="84" rx="8" fill="rgba(255,255,255,0.08)" stroke="rgba(230,194,88,0.5)" strokeWidth="1.3" />
          <rect x="128" y="30" width="42" height="6" rx="3" fill="#E6C258" />
          <rect x="128" y="44" width="48" height="4.5" rx="2" fill="rgba(217,227,223,0.45)" />
          <rect x="128" y="54" width="38" height="4.5" rx="2" fill="rgba(217,227,223,0.32)" />
          <motion.circle
            cx="153"
            cy="78"
            r="12"
            fill="#E6C258"
            animate={{ scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <path d="M 148 78 L 151.5 81.5 L 159 74" fill="none" stroke="#0A3D37" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 210 116" className="w-full h-full block" aria-hidden="true">
      <g>
        {[40, 28].map((r, i) => (
          <motion.circle
            key={r}
            cx="105"
            cy="56"
            r={r}
            fill="none"
            stroke="#E6C258"
            strokeOpacity={0.22 + i * 0.14}
            strokeWidth="1.4"
            strokeDasharray="5 4"
            animate={{ rotate: i === 0 ? 360 : -360 }}
            transition={{ duration: 14 + i * 4, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '105px 56px' }}
          />
        ))}
      </g>
      <motion.g
        initial={{ scale: 0.78, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <circle cx="105" cy="56" r="21" fill="#E6C258" />
        <path
          d="M 96 56 L 102.5 62.5 L 115 49"
          fill="none"
          stroke="#0A3D37"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
      <motion.rect
        x="48"
        y="94"
        width="114"
        height="10"
        rx="5"
        fill="rgba(230,194,88,0.22)"
        stroke="#E6C258"
        strokeWidth="1"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <rect x="64" y="97.5" width="82" height="3" rx="1.5" fill="#E6C258" />
    </svg>
  )
}

export function FareLearningHeroExperience() {
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set([1, 5, 10, 14, 19, 23, 28, 31, 34]))

  useEffect(() => {
    if (paused) return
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
    }, 1250)

    return () => {
      window.clearInterval(interval)
    }
  }, [paused])

  const allAnswered = step === 3
  const answeredPct = (step + 1) * 25
  const activeTrack = learningTracks[step] ?? learningTracks[0]
  const ActiveTrackIcon = activeTrack.Icon

  return {
    selectedIds,
    allAnswered,
    illustration: (
      <div
        className="relative w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          aria-hidden="true"
          className="absolute inset-[4%_4%_8%] [background:radial-gradient(circle_at_54%_46%,rgba(230,194,88,0.22)_0%,rgba(27,118,107,0.22)_54%,transparent_78%)] [filter:blur(28px)] pointer-events-none"
        />

        <div
          role="region"
          aria-label="Interactive preview of FARE real estate mastery tracks"
          className={`relative z-[1] box-border w-full rounded-[8px] bg-[rgba(5,32,28,0.88)] [backdrop-filter:blur(16px)] [-webkit-backdrop-filter:blur(16px)] p-[18px] shadow-[0_26px_60px_-22px_rgba(2,14,12,0.75)] [transition:border-color_0.35s_ease] ${
            allAnswered ? '[border:1px_solid_rgba(230,194,88,0.52)]' : '[border:1px_solid_rgba(143,199,190,0.26)]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-[10px] pb-[14px] [border-bottom:1px_solid_rgba(143,199,190,0.16)]">
            <div className="flex items-center gap-[10px] min-w-0">
              <span
                aria-hidden="true"
                className="w-[36px] h-[36px] rounded-[8px] bg-[#E6C258] text-[#0A3D37] inline-flex items-center justify-center flex-none shadow-[0_6px_14px_-6px_rgba(230,194,88,0.5)]"
              >
                <GraduationCap size={20} weight="duotone" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-bold tracking-[0.08em] text-[#E6C258] uppercase">
                  FARE REAL ESTATE HUB
                </span>
                <span className="inline-flex items-center gap-[6px] text-[14.5px] font-semibold text-[#FFFFFF] leading-[1.25]">
                  {allAnswered ? (
                    'All doubts cleared'
                  ) : (
                    <>
                      <span>Practice</span>
                      <ArrowRight aria-hidden="true" size={13} weight="bold" className="text-[#E6C258]" />
                      <span>Mastery</span>
                    </>
                  )}
                </span>
              </div>
            </div>

            <span
              className={`rounded-full py-[5px] px-[12px] text-[12px] font-bold leading-[1.2] whitespace-nowrap [transition:background-color_0.3s_ease,color_0.3s_ease] ${
                allAnswered
                  ? 'bg-[#E6C258] text-[#0A3D37]'
                  : 'bg-[rgba(91,183,173,0.18)] text-[#DDF3EF]'
              }`}
            >
              {allAnswered ? 'All Answered' : 'Skill Training'}
            </span>
          </div>

          <div className="mt-[14px] grid grid-cols-1 @[520px]/pg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-[14px] items-stretch">
            <div className="relative rounded-[8px] overflow-hidden bg-[rgba(7,43,38,0.72)] flex flex-col justify-between p-[14px]">
              <img
                src={heroArchitectureImg}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-[0.2] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,43,38,0.48)_0%,rgba(5,32,28,0.95)_100%)] pointer-events-none"
              />

              <div className="relative z-[1] flex items-center justify-between gap-[8px]">
                <span className="inline-flex items-center gap-[6px] py-[4px] px-[10px] rounded-full bg-[rgba(6,38,34,0.86)] text-[12px] font-semibold text-[#F5DC89]">
                  <ActiveTrackIcon size={14} weight="duotone" className="text-[#E6C258]" />
                  <span>{activeTrack.label}</span>
                </span>
                <span className="w-[28px] h-[28px] rounded-[8px] bg-[rgba(255,255,255,0.08)] inline-flex items-center justify-center text-[#5BB7AD]">
                  <Buildings size={15} weight="duotone" />
                </span>
              </div>

              <div className="relative z-[1] my-[8px] h-[116px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className="w-full h-full"
                  >
                    <CenterTrackVisual step={step} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative z-[1] pt-[8px]">
                <div className="flex items-center justify-between gap-[8px] mb-[6px]">
                  <span className="text-[12.5px] font-semibold text-[#FFFFFF]">
                    {allAnswered ? 'All questions answered' : 'Buyer questions answered'}
                  </span>
                  <span className="text-[12.5px] font-bold text-[#F5DC89] tabular-nums">
                    {answeredPct}%
                  </span>
                </div>
                <div className="h-[6px] w-full rounded-full bg-[rgba(255,255,255,0.16)] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#E6C258_0%,#F5DC89_100%)]"
                    initial={false}
                    animate={{ width: `${answeredPct}%` }}
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-[8px] content-between">
              {learningTracks.map((item, idx) => {
                const rowLit = idx <= step
                const isCurrent = idx === step
                const RowIcon = item.Icon
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    onClick={() => setStep(idx)}
                    animate={{ x: isCurrent ? 3 : 0 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className={`w-full box-border text-left cursor-pointer rounded-[8px] py-[10px] px-[12px] flex items-center gap-[10px] border-0 [transition:background-color_0.24s_ease,box-shadow_0.24s_ease] ${
                      isCurrent
                        ? 'bg-[rgba(230,194,88,0.22)] shadow-[inset_3px_0_0_#E6C258]'
                        : rowLit
                          ? 'bg-[rgba(230,194,88,0.1)]'
                          : 'bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.09)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-[28px] h-[28px] rounded-full inline-flex items-center justify-center flex-none ${
                        rowLit
                          ? 'bg-[#E6C258] text-[#0A3D37]'
                          : 'bg-[rgba(255,255,255,0.09)] text-[#DDF3EF]'
                      }`}
                    >
                      {rowLit ? <Check size={14} weight="bold" /> : <RowIcon size={14} weight="duotone" />}
                    </span>

                    <span className="flex-1 min-w-0 text-[14.5px] leading-[1.25] font-semibold text-[#FFFFFF] truncate">
                      {item.label}
                    </span>

                    <span
                      className={`flex-none text-[11.5px] font-bold inline-flex items-center gap-[4px] ${
                        rowLit ? 'text-[#F5DC89]' : 'text-[#8FC7BE]'
                      }`}
                    >
                      {rowLit ? (
                        <>
                          <CheckCircle size={13} weight="fill" className="text-[#E6C258]" />
                          <span>{allAnswered ? 'Answered' : item.tag}</span>
                        </>
                      ) : (
                        <span className="tabular-nums">{item.stepLabel}</span>
                      )}
                    </span>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    ),
  }
}
