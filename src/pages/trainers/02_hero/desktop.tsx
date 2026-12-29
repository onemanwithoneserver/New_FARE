import { UsersThree } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, NumberTicker } from '../../../shared/AnimatedUI'
import { pickRandomSubset } from '../../../shared/randomSelection'
import { EASE } from '../../../shared/theme'
import { Button } from '../../../shared/ui'
import { batchCard, hero } from './data'

const plotRows = [
  { y: -150, cols: [-60, 2, 64, 126, 188, 250, 312, 374, 436, 560, 622, 684, 746, 808, 870] },
  { y: -66, cols: [-60, 2, 64, 126, 188, 250, 312, 374, 436, 560, 622, 684, 746, 808, 870] },
  { y: 86, cols: [-60, 2, 64, 126, 560, 622, 684, 746, 808, 870] },
  { y: 170, cols: [-60, 2, 64, 126, 560, 622, 684, 746, 808, 870] },
  { y: 322, cols: [-60, 2, 64, 126, 188, 250, 312, 374, 436, 560, 622, 684, 746] },
  { y: 406, cols: [-60, 2, 64, 126, 188, 250, 312, 374, 436, 560, 622, 684, 746] },
  { y: 558, cols: [-60, 2, 64, 126, 188, 250, 312, 374, 436, 560, 622, 684, 746, 808, 870] },
  { y: 642, cols: [-60, 2, 64, 126, 188, 250, 312, 374, 436, 560, 622, 684, 746, 808, 870] },
]

const plotCells = plotRows.flatMap((row) => row.cols.map((x) => ({ x, y: row.y }))).map((cell, index) => ({
  ...cell,
  num: index + 1,
}))

const visiblePlotIndices = plotCells.reduce<number[]>((acc, cell, idx) => {
  if (cell.x >= 126 && cell.x <= 746 && cell.y >= -66 && cell.y <= 558) {
    acc.push(idx)
  }
  return acc
}, [])

const roadYLevels = [52, 288, 524]

function nearestRoadPath(x: number, y: number): string {
  const cy = y + 42
  const cx = x + 31
  const roadY = roadYLevels.reduce((best, curr) => (Math.abs(curr - cy) < Math.abs(best - cy) ? curr : best), roadYLevels[0])
  return `M 529 ${roadY} L ${cx} ${roadY} L ${cx} ${cy}`
}

export default function TrainersHeroDesktop() {
  const [lineIndices, setLineIndices] = useState<number[]>([])
  const [selectedSet, setSelectedSet] = useState<Set<number>>(() => new Set())
  const [roundKey, setRoundKey] = useState(0)

  useEffect(() => {
    let revealTimer = 0
    let resetTimer = 0

    const runWave = () => {
      const picks = pickRandomSubset(plotCells.length, 0.5, visiblePlotIndices)
      setLineIndices(picks)
      setSelectedSet(new Set())
      setRoundKey((k) => k + 1)

      revealTimer = window.setTimeout(() => {
        setSelectedSet(new Set(picks))
      }, 420)

      resetTimer = window.setTimeout(() => {
        setLineIndices([])
        setSelectedSet(new Set())
      }, 2400)
    }

    const initialTimer = window.setTimeout(runWave, 360)
    const cycleTimer = window.setInterval(runWave, 2750)

    return () => {
      window.clearTimeout(initialTimer)
      window.clearTimeout(revealTimer)
      window.clearTimeout(resetTimer)
      window.clearInterval(cycleTimer)
    }
  }, [])
  return (
    <section
      className="p-0 w-full relative [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] text-[#FFFFFF] overflow-hidden"
    >
      <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
      <div
        className="thb max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center"
      >
        <motion.div
          className="herotx relative z-[2] py-[clamp(44px,5cqw,72px)] px-0 flex flex-col gap-[20px] items-start justify-center"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="herony m-0">
            <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
          </p>
          <h1
            className="m-0 font-semibold tracking-[-0.02em] text-[clamp(34px,4.1cqw,58px)] leading-[1.07] text-[#FFFFFF] text-balance"
          >
            {hero.headlineLead}
            <BlurText delay={0.14} className="block text-[#E6C258]">
              {hero.headlineHighlight}
            </BlurText>
          </h1>
          <p className="m-0 text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty max-w-[480px]">
            {hero.intro}
          </p>
          <div className="flex flex-wrap gap-[12px]">
            <Button href={hero.primaryCta.href} tone="gold">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} tone="ghost" arrow={false}>
              {hero.secondaryCta.label}
            </Button>
          </div>
          <p className="m-0 text-[15px] leading-[1.55] text-[#AEC5C3]">{hero.footnote}</p>
        </motion.div>

        <div className="heropic min-h-[480px] relative overflow-hidden">
          <div
            className="absolute inset-0 [mask-image:linear-gradient(90deg,transparent,#000_26%)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_26%)]"
          >
            <svg
              role="img"
              aria-label="A plotted development layout plan with numbered plots, roads, a park, and one plot marked in gold"
              viewBox="0 0 900 760"
              preserveAspectRatio="xMinYMid slice"
              fontFamily="'Figtree', sans-serif"
              fontWeight="600"
              className="block w-full h-full"
            >
              <g transform="rotate(-13 450 380)">
                {plotCells.map(({ x, y, num }, idx) => {
                  const isGold = selectedSet.has(idx)
                  return (
                    <g key={`${x}-${y}`}>
                      <rect
                        x={x}
                        y={y}
                        width="62"
                        height="84"
                        fill={isGold ? '#E6C258' : '#FFFFFF'}
                        fillOpacity={isGold ? 0.94 : 0.055}
                        stroke={isGold ? '#E6C258' : '#5BB7AD'}
                        strokeOpacity={isGold ? 0.95 : 0.6}
                        strokeWidth={isGold ? '1.8' : '1.3'}
                      />
                      <text x={x + 7} y={y + 18} fontSize="11.5" fill={isGold ? '#0A3D37' : '#96D3CC'}>
                        {num}
                      </text>
                    </g>
                  )
                })}
                <path d="M246 86h252v168H246z" fill="#27665E" fillOpacity=".5" stroke="#5BB7AD" strokeOpacity=".6" strokeWidth="1.3" />
                <ellipse cx="380" cy="172" rx="74" ry="42" fill="#35A99B" stroke="#5BB7AD" strokeOpacity=".6" strokeWidth="1.3" />
                <path d="M262 238c40-20 36-120 108-126s110 20 114 60" fill="none" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="7" />
                <g fill="#96D3CC" fontSize="15" letterSpacing="2">
                  <text x="70" y="38">40 FT ROAD</text>
                  <text x="640" y="274">30 FT ROAD</text>
                  <text x="70" y="510">60 FT ROAD</text>
                </g>
                <path d="M-60 52h1200M-60 288h1200M-60 524h1200M529 -150v1000" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="2" strokeDasharray="16 12" fill="none" opacity=".9" />
                {lineIndices.map((idx, orderIdx) => {
                  const cell = plotCells[idx]
                  if (!cell) return null
                  return (
                    <motion.path
                      key={`plot-trace-${roundKey}-${idx}`}
                      d={nearestRoadPath(cell.x, cell.y)}
                      fill="none"
                      stroke="#E6C258"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 0.88 }}
                      transition={{ duration: 0.38, delay: Math.min(0.2, orderIdx * 0.01), ease: 'easeOut' }}
                    />
                  )
                })}
              </g>
            </svg>
          </div>

          <motion.div
            className="pcall absolute left-[50%] top-[50%] [transform:translate(-50%,-50%)] w-[344px] box-border bg-[#FFFFFF] text-[#0A3D37] [border:1px_solid_rgba(255,255,255,0.22)] rounded-[8px] overflow-hidden shadow-[0_22px_46px_-18px_rgba(6,38,34,0.56)]"
            role="group"
            aria-label={batchCard.ariaLabel}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
          >
            <div className="flex items-center gap-[11px] pt-[15px] px-[16px] pb-[13px] [border-bottom:1px_solid_#ECE5D3]">
              <span
                aria-hidden="true"
                className="flex-none w-[40px] h-[40px] rounded-[8px] bg-[#0A3D37] text-[#E6C258] flex items-center justify-center"
              >
                <UsersThree size={21} weight="duotone" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="m-0 text-[17px] leading-[1.25] font-semibold tracking-[-0.018em]">{batchCard.title}</p>
                <p className="m-0 text-[14.5px] leading-[1.35] text-[#3F484A]">{batchCard.subtitle}</p>
              </div>
              <span className="rounded-full bg-[#F4F0E5] text-[14px] leading-[1.3] font-semibold py-[4px] px-[10px]">
                {batchCard.badge}
              </span>
            </div>

            <ul className="list-none m-0 pt-[18px] px-[16px] pb-0 grid gap-[16px]">
              {batchCard.metrics.map((m) => {
                const numericVal = /^\d+$/.test(String(m.value).trim()) ? Number(m.value) : null
                return (
                  <li key={m.label} className="block">
                    <div className="flex justify-between gap-[10px] text-[15.5px] leading-[1.35] font-semibold">
                      <span>{m.label}</span>
                      <span>
                        <strong className="font-semibold">
                          {numericVal !== null ? <NumberTicker value={numericVal} /> : m.value}
                        </strong>
                        <span className="text-[#3F484A] font-medium">{m.total}</span>
                      </span>
                    </div>
                    <div aria-hidden="true" className="mt-[7px] h-[8px] rounded-[8px] bg-[#ECE5D3] overflow-hidden">
                      <span className={`block h-full rounded-[8px] ${(m.goldBar) ? "bg-[#E6C258]" : "bg-[#0A3D37]"}`} style={{ width: m.percent }} />
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="mt-[18px] mx-[16px] mb-[16px] bg-[#0A3D37] text-[#FFFFFF] rounded-[8px] py-[13px] px-[14px]">
              <p className="m-0 text-[14.5px] leading-[1.3] font-semibold text-[#E6C258]">{batchCard.calloutLabel}</p>
              <p className="mt-[3px] mx-0 mb-0 text-[16.5px] leading-[1.35] font-semibold">{batchCard.calloutText}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
