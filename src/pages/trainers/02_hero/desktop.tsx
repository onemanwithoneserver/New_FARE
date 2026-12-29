import { UsersThree } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, NumberTicker } from '../../../shared/AnimatedUI'
import { pickRandomSubset } from '../../../shared/randomSelection'
import { EASE, gold, green, grey, heroGradient, sandMist, tight, wrap } from '../../../shared/theme'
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
      style={{
        padding: 0,
        width: '100%',
        position: 'relative',
        background: heroGradient,
        color: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
      <div
        className="thb"
        style={{
          ...wrap,
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          alignItems: 'center',
        }}
      >
        <motion.div
          className="herotx"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{
            position: 'relative',
            zIndex: 2,
            padding: 'clamp(44px, 5cqw, 72px) 0',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}
        >
          <p className="herony" style={{ margin: 0 }}>
            <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
          </p>
          <h1
            style={{
              margin: 0,
              fontWeight: 600,
              letterSpacing: '-0.02em',
              fontSize: 'clamp(34px, 4.1cqw, 58px)',
              lineHeight: 1.07,
              color: '#FFFFFF',
              textWrap: 'balance',
            }}
          >
            {hero.headlineLead}
            <BlurText delay={0.14} style={{ display: 'block', color: gold }}>
              {hero.headlineHighlight}
            </BlurText>
          </h1>
          <p style={{ margin: 0, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty', maxWidth: 480 }}>
            {hero.intro}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Button href={hero.primaryCta.href} tone="gold">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} tone="ghost" arrow={false}>
              {hero.secondaryCta.label}
            </Button>
          </div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#AEC5C3' }}>{hero.footnote}</p>
        </motion.div>

        <div className="heropic" style={{ minHeight: 480, position: 'relative', overflow: 'hidden' }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              maskImage: 'linear-gradient(90deg, transparent, #000 26%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 26%)',
            }}
          >
            <svg
              role="img"
              aria-label="A plotted development layout plan with numbered plots, roads, a park, and one plot marked in gold"
              viewBox="0 0 900 760"
              preserveAspectRatio="xMinYMid slice"
              fontFamily="'Figtree', sans-serif"
              fontWeight="600"
              style={{ display: 'block', width: '100%', height: '100%' }}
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
            className="pcall"
            role="group"
            aria-label={batchCard.ariaLabel}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 344,
              boxSizing: 'border-box',
              background: '#FFFFFF',
              color: green,
              border: '1px solid rgba(255,255,255,0.22)',
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 22px 46px -18px rgba(6,38,34,0.56)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '15px 16px 13px', borderBottom: '1px solid #ECE5D3' }}>
              <span
                aria-hidden="true"
                style={{
                  flex: 'none',
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  background: green,
                  color: gold,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <UsersThree size={21} weight="duotone" />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.25, fontWeight: 600, letterSpacing: tight }}>{batchCard.title}</p>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.35, color: grey }}>{batchCard.subtitle}</p>
              </div>
              <span style={{ borderRadius: 999, background: sandMist, fontSize: 14, lineHeight: 1.3, fontWeight: 600, padding: '4px 10px' }}>
                {batchCard.badge}
              </span>
            </div>

            <ul style={{ listStyle: 'none', margin: 0, padding: '18px 16px 0', display: 'grid', gap: 16 }}>
              {batchCard.metrics.map((m) => {
                const numericVal = /^\d+$/.test(String(m.value).trim()) ? Number(m.value) : null
                return (
                  <li key={m.label} style={{ display: 'block' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 15.5, lineHeight: 1.35, fontWeight: 600 }}>
                      <span>{m.label}</span>
                      <span>
                        <strong style={{ fontWeight: 600 }}>
                          {numericVal !== null ? <NumberTicker value={numericVal} /> : m.value}
                        </strong>
                        <span style={{ color: grey, fontWeight: 500 }}>{m.total}</span>
                      </span>
                    </div>
                    <div aria-hidden="true" style={{ marginTop: 7, height: 8, borderRadius: 8, background: '#ECE5D3', overflow: 'hidden' }}>
                      <span style={{ display: 'block', height: '100%', width: m.percent, background: m.goldBar ? gold : green, borderRadius: 8 }} />
                    </div>
                  </li>
                )
              })}
            </ul>

            <div style={{ margin: '18px 16px 16px', background: green, color: '#FFFFFF', borderRadius: 8, padding: '13px 14px' }}>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.3, fontWeight: 600, color: gold }}>{batchCard.calloutLabel}</p>
              <p style={{ margin: '3px 0 0', fontSize: 16.5, lineHeight: 1.35, fontWeight: 600 }}>{batchCard.calloutText}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
