import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { darkGold, EASE, gold, green, grey, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { heroContent } from './data'

function FunnelAvatar({ active }: { active?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      width="38"
      height="38"
      fill="none"
      stroke={active ? '#FFF0B8' : '#E6C258'}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: 'none', display: 'block' }}
    >
      <circle cx="32" cy="32" r="29" />
      <circle cx="32" cy="24" r="8" />
      <path d="M17 49v-2a11 11 0 0 1 11-11h8a11 11 0 0 1 11 11v2" />
    </svg>
  )
}

export default function ImproveTeamHeroDesktop() {
  const [activeStage, setActiveStage] = useState(0)
  const [hoveredStage, setHoveredStage] = useState<number | null>(null)

  useEffect(() => {
    if (hoveredStage !== null) return
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % heroContent.funnelStages.length)
    }, 2200)
    return () => window.clearInterval(timer)
  }, [hoveredStage])

  const currentStage = hoveredStage ?? activeStage

  return (
    <section style={{ padding: 0 }}>
      <div
        className="zh tzh"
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
        <div className="thr" style={{ ...wrap, position: 'relative', zIndex: 2, display: 'grid', alignItems: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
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
              <p style={{ margin: '22px 0 28px', maxWidth: 460, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
                {heroContent.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Button href={heroContent.primaryCta.href} tone="gold" external>
                  {heroContent.primaryCta.label}
                </Button>
                <Button href={heroContent.secondaryCta.href} tone="ghost" arrow={false} external>
                  {heroContent.secondaryCta.label}
                </Button>
              </div>
            </motion.div>

            <motion.ol
              className="fnl"
              aria-label={heroContent.funnelAriaLabel}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              style={{ margin: 0, padding: 0, display: 'grid', gap: 9, justifyItems: 'center' }}
            >
              {heroContent.funnelStages.map((item, idx) => {
                const isActive = currentStage === idx
                return (
                  <li
                    key={item.stage}
                    className={item.className}
                    onMouseEnter={() => setHoveredStage(idx)}
                    onMouseLeave={() => setHoveredStage(null)}
                    onClick={() => setActiveStage(idx)}
                    style={{ listStyle: 'none', cursor: 'pointer' }}
                  >
                    <SpotlightCard
                      spotlightColor="rgba(230,194,88,0.16)"
                      style={{
                        boxSizing: 'border-box',
                        background: isActive ? 'rgba(230, 194, 88, 0.16)' : 'rgba(255, 255, 255, 0.06)',
                        border: isActive ? `1px solid ${gold}` : '1px solid rgba(255,255,255,0.12)',
                        borderRadius: 8,
                        padding: '11px 18px',
                        display: 'flex',
                        gap: 14,
                        alignItems: 'center',
                        transition: 'background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
                        transform: isActive ? 'scale(1.02)' : 'scale(1)',
                      }}
                    >
                      <FunnelAvatar active={isActive} />
                      <span style={{ minWidth: 0 }}>
                        <strong style={{ display: 'block', fontSize: 19, lineHeight: 1.3, fontWeight: 600, color: isActive ? gold : '#FFFFFF' }}>{item.stage}</strong>
                        <span style={{ display: 'block', fontSize: 17, lineHeight: 1.4, color: '#E6DCC4' }}>{item.issue}</span>
                      </span>
                    </SpotlightCard>
                  </li>
                )
              })}
            </motion.ol>
          </div>
      </div>

      <div style={{ ...wrap, position: 'relative', zIndex: 3, padding: '0 clamp(20px, 3.4cqw, 48px)' }}>
        <div className="zhf" style={{ position: 'relative' }}>
          <div className="tsc" style={{ position: 'relative', background: '#FFFFFF', borderRadius: 8, border: '1px solid rgba(10,61,55,0.1)', boxShadow: hairlineShadow }}>
            <p style={{ margin: '0 0 18px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{heroContent.scanLabel}</p>
            <ol className="z3b" style={{ margin: 0, padding: 0, display: 'grid' }}>
              {heroContent.scanSteps.map((step) => (
                <li key={step.title} style={{ listStyle: 'none', display: 'flex' }}>
                  <SpotlightCard
                    spotlightColor="rgba(230,194,88,0.14)"
                    style={{ flex: 1, borderTop: `4px solid ${gold}`, padding: '16px 8px 4px', borderRadius: '0 0 8px 8px' }}
                  >
                    <h3 style={{ margin: 0, color: green, fontSize: 23, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                      {step.title}
                    </h3>
                    <p style={{ margin: '5px 0 0', fontSize: 17, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{step.body}</p>
                  </SpotlightCard>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
