import { UsersThree } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { AnimatedShinyPill, BlurText, BorderBeam, DotPattern, NumberTicker } from '../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../shared/HeroScene3D'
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

export default function TrainersHeroDesktop() {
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
      <DotPattern opacity={0.44} gap={30} color="rgba(150,211,204,0.2)" />
      <HeroScene3D variant="grid3d" opacity={0.44} />
      <div
        style={{
          ...wrap,
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(440px, 100%), 1fr))',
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
            padding: 'clamp(36px, 5cqw, 72px) clamp(22px, 4.4cqw, 62px)',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}
        >
          <p className="herony" style={{ margin: 0 }}>
            <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
          </p>
          <h1 style={{ margin: 0, fontWeight: 600, letterSpacing: '-0.02em', fontSize: 'clamp(34px, 4.1cqw, 56px)', lineHeight: 1.09, textWrap: 'balance' }}>
            {hero.headlineLead}
            <BlurText delay={0.14} style={{ color: gold }}>
              {hero.headlineHighlight}
            </BlurText>
          </h1>
          <p style={{ margin: 0, fontSize: 'clamp(18px, 1.5cqw, 20px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty', maxWidth: 540 }}>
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

        <div className="heropic" style={{ minHeight: 520, position: 'relative', overflow: 'hidden' }}>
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
                {plotCells.map(({ x, y, num }) => {
                  const isGold = num === 48
                  const isHighlight = num === 42 || num === 50 || num === 58
                  return (
                    <g key={`${x}-${y}`}>
                      <rect
                        x={x}
                        y={y}
                        width="62"
                        height="84"
                        fill={isGold ? '#E6C258' : '#FFFFFF'}
                        fillOpacity={isGold ? 1 : isHighlight ? 0.2 : 0.055}
                        stroke="#5BB7AD"
                        strokeOpacity=".6"
                        strokeWidth="1.3"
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
              border: '7px solid #072A26',
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 24px 48px -20px rgba(6,38,34,0.62)',
            }}
          >
            <BorderBeam duration={10} borderRadius={8} />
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
