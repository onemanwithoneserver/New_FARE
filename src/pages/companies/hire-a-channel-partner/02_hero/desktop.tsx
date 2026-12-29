import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { pickRandomSubset } from '../../../../shared/randomSelection'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, EASE, gold, green, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { heroContent, networkNodes } from './data'

export default function HireChannelPartnerHeroDesktop() {
  const [lineTargets, setLineTargets] = useState<number[]>([])
  const [selectedSet, setSelectedSet] = useState<Set<number>>(() => new Set())
  const [roundKey, setRoundKey] = useState(0)

  useEffect(() => {
    let revealTimer = 0
    let resetTimer = 0

    const runWave = () => {
      const picks = pickRandomSubset(networkNodes.length, 0.5)
      setLineTargets(picks)
      setSelectedSet(new Set())
      setRoundKey((k) => k + 1)

      revealTimer = window.setTimeout(() => {
        setSelectedSet(new Set(picks))
      }, 420)

      resetTimer = window.setTimeout(() => {
        setLineTargets([])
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
    <section style={{ padding: 0 }}>
      <div
        className="zh"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: heroGradient,
          position: 'relative',
          overflow: 'hidden',
          color: '#FFFFFF',
          borderRadius: 0,
        }}
      >
        <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        <div
          aria-hidden="true"
          className="zw"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '50%',
            maskImage: 'linear-gradient(90deg, transparent, #000 30%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 30%)',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 900 880"
            preserveAspectRatio="xMidYMid slice"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          >
            {networkNodes.map((n) => (
              <path
                key={`line-${n.x}-${n.y}`}
                d={`M520 440L${n.x} ${n.y}`}
                stroke="#8FC7BE"
                strokeWidth="1.2"
                opacity="0.22"
              />
            ))}
            {lineTargets.map((idx, orderIdx) => {
              const n = networkNodes[idx]
              if (!n) return null
              return (
                <motion.path
                  key={`active-line-${roundKey}-${idx}`}
                  d={`M520 440L${n.x} ${n.y}`}
                  stroke="#E6C258"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.35 }}
                  animate={{ pathLength: 1, opacity: 0.92 }}
                  transition={{ duration: 0.38, delay: orderIdx * 0.02, ease: 'easeOut' }}
                />
              )
            })}
            {networkNodes.map((n, idx) => {
              const isSelected = selectedSet.has(idx)
              const headR = n.r * 0.304
              const headY = n.y - n.r * 0.33
              const shoulderY = n.y + n.r * 0.58
              const shoulderX = n.r * 0.53
              return (
                <g key={`node-${n.x}-${n.y}`}>
                  {isSelected && (
                    <motion.circle
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill="none"
                      stroke="#E6C258"
                      strokeWidth="1.8"
                      initial={{ r: n.r, opacity: 0.7 }}
                      animate={{ r: n.r + 16, opacity: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                  <circle cx={n.x} cy={n.y} r={n.r} fill="#0D433D" />
                  <g
                    opacity={isSelected ? 1 : 0.34}
                    stroke={isSelected ? '#E6C258' : '#8FC7BE'}
                    strokeWidth={isSelected ? 2.2 : 1.5}
                    strokeLinecap="round"
                    fill="none"
                  >
                    <circle cx={n.x} cy={n.y} r={n.r} fill={isSelected ? 'rgba(230,194,88,.16)' : 'none'} />
                    <circle cx={n.x} cy={headY} r={headR} />
                    <path
                      d={`M${(n.x - shoulderX).toFixed(1)} ${shoulderY.toFixed(1)}c2 -13 10 -18 ${shoulderX.toFixed(1)} -18s${(shoulderX - 2).toFixed(1)} 5 ${shoulderX.toFixed(1)} 18`}
                    />
                  </g>
                  {isSelected && (
                    <motion.g
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      style={{ transformOrigin: `${n.x + 27}px ${n.y - 27}px` }}
                    >
                      <circle cx={n.x + 27} cy={n.y - 27} r="13" fill="#E6C258" />
                      <path
                        d={`M${n.x + 21} ${n.y - 26.5}l4.2 4.2 7.8 -8.3`}
                        fill="none"
                        stroke="#0A3D37"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.g>
                  )}
                </g>
              )
            })}
            <motion.circle
              cx="520"
              cy="440"
              r="62"
              fill="none"
              stroke="#E6C258"
              strokeWidth="2"
              animate={{ r: [62, 134], opacity: [0.5, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
            />
            <circle cx="520" cy="440" r="62" fill="#E6C258" />
            <g fill="none" stroke="#0A3D37" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M494 468v-50l26 -13 26 13v50zM513 468v-15h14v15M508 430h.1M532 430h.1M508 443h.1M532 443h.1" />
            </g>
          </svg>
        </div>

        <div style={{ ...wrap, position: 'relative', zIndex: 2 }}>
          <motion.div
            className="zhi"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ position: 'relative', zIndex: 2 }}
          >
            <p style={{ margin: '0 0 18px' }}>
              <AnimatedShinyPill>{heroContent.eyebrow}</AnimatedShinyPill>
            </p>
            <h1
              style={{
                margin: 0,
                fontWeight: 600,
                letterSpacing: tight,
                fontSize: 'clamp(34px, 4.1cqw, 58px)',
                lineHeight: 1.06,
                color: '#FFFFFF',
                textWrap: 'balance',
              }}
            >
              {heroContent.titleLead}
              <BlurText delay={0.14} style={{ display: 'block', color: gold }}>
                {heroContent.titleAccent}
              </BlurText>
            </h1>
            <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 21, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>
              {heroContent.intro}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={heroContent.primaryCta.href} tone="gold">
                {heroContent.primaryCta.label}
              </Button>
              <Button href={heroContent.secondaryCta.href} tone="ghost" arrow={false}>
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div style={{ ...wrap, position: 'relative', zIndex: 3, padding: '0 clamp(20px, 3.4cqw, 48px)' }}>
        <div className="zhf" style={{ position: 'relative' }}>
          <div style={{ position: 'relative', background: '#FFFFFF', borderRadius: 8, border: '1px solid rgba(10,61,55,0.1)', boxShadow: hairlineShadow }}>
            <ul className="zau" style={{ margin: 0, display: 'grid' }}>
              {heroContent.jumpCards.map((card) => (
                <li key={card.label} style={{ listStyle: 'none', display: 'grid' }}>
                  <SpotlightCard spotlightColor="rgba(230,194,88,0.14)" style={{ borderRadius: 8, display: 'flex' }}>
                    <SmartLink
                      className="zal"
                      href={card.href}
                      style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        textDecoration: 'none',
                        color: green,
                        borderTop: `4px solid ${gold}`,
                        padding: '16px 8px 6px',
                      }}
                    >
                      <span style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{card.label}</span>
                      <span
                        className="zqt"
                        style={{
                          margin: '9px 0 14px',
                          fontSize: 'clamp(22px, 1.9cqw, 27px)',
                          lineHeight: 1.2,
                          fontWeight: 600,
                          letterSpacing: tight,
                          textWrap: 'balance',
                        }}
                      >
                        {card.quote}
                      </span>
                      <span
                        className="zak"
                        style={{
                          marginTop: 'auto',
                          fontSize: 17,
                          lineHeight: 1.4,
                          fontWeight: 600,
                          textDecoration: 'underline 2px',
                          textUnderlineOffset: 5,
                        }}
                      >
                        {card.action}
                      </span>
                    </SmartLink>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
