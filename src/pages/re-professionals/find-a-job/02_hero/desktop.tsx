import {
  Buildings,
  ClipboardText,
  Clock,
  Handshake,
  Megaphone,
  PhoneCall,
  Sparkle,
  Target,
  UserCircle,
} from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { LottieVerifiedPulse } from '../../../../shared/AnimatedIllustrations'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { darkGold, EASE, gold, green, grey, hairlineShadow, heroGradient, h3Small, tight, wrap } from '../../../../shared/theme'
import { Button, IconBadge } from '../../../../shared/ui'
import { hero, highlightsStrip, profileCards } from './data'

const stripIcons = [Sparkle, Buildings, Target]
const cardIcons = [Handshake, PhoneCall, Megaphone, ClipboardText]

export default function FindAJobHeroDesktop() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % profileCards.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [paused])

  const activeCard = profileCards[activeIdx]
  const ActiveCardIcon = cardIcons[activeIdx] ?? UserCircle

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
            <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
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
            <p style={{ margin: '18px 0 0', display: 'flex', gap: 9, alignItems: 'center', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: gold }}>
              <Clock aria-hidden="true" size={20} weight="duotone" style={{ color: gold, flex: 'none' }} />
              <span>{hero.earlyNote}</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            style={{ position: 'relative', minWidth: 0 }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                marginBottom: 14,
              }}
            >
              {profileCards.map((card, idx) => {
                const selected = idx === activeIdx
                const TabIcon = cardIcons[idx] ?? UserCircle
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      borderRadius: 999,
                      border: selected ? `1px solid ${gold}` : '1px solid rgba(255,255,255,0.16)',
                      background: selected ? 'rgba(230,194,88,0.18)' : 'rgba(255,255,255,0.06)',
                      color: selected ? gold : '#D9E3DF',
                      padding: '6px 12px',
                      fontFamily: 'inherit',
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <TabIcon aria-hidden="true" size={14} weight="duotone" />
                    <span>{card.roleType}</span>
                  </button>
                )
              })}
            </div>

            <div style={{ position: 'relative', paddingTop: 12, paddingRight: 14, paddingBottom: 18 }}>
              {[3, 2, 1].map((offset) => {
                const bgIdx = (activeIdx + offset) % profileCards.length
                const bgCard = profileCards[bgIdx]
                return (
                  <div
                    key={bgCard.id}
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: offset * 5,
                      right: (3 - offset) * 5,
                      top: offset * 4,
                      bottom: (3 - offset) * 6,
                      borderRadius: 8,
                      background: offset === 1 ? 'rgba(251, 249, 244, 0.22)' : offset === 2 ? 'rgba(91, 183, 173, 0.16)' : 'rgba(230, 194, 88, 0.12)',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                      transform: `translateY(${offset * 7}px) scale(${1 - offset * 0.025})`,
                      transition: 'transform 0.35s ease, opacity 0.35s ease',
                      pointerEvents: 'none',
                    }}
                  />
                )
              })}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    boxSizing: 'border-box',
                    background: '#FFFFFF',
                    color: green,
                    borderRadius: 8,
                    border: '1px solid rgba(10,61,55,0.1)',
                    padding: '22px 24px 20px',
                    boxShadow: '0 24px 48px -20px rgba(4,24,22,0.52)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 14 }}>
                    <span style={{ fontSize: 15, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{activeCard.roleType}</span>
                    <span
                      style={{
                        borderRadius: 999,
                        background: activeCard.tint,
                        color: green,
                        fontSize: 13,
                        fontWeight: 600,
                        padding: '4px 10px',
                      }}
                    >
                      {activeCard.score}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 16 }}>
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: 52,
                        height: 52,
                        borderRadius: '50%',
                        background: activeCard.tint,
                        color: green,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <ActiveCardIcon size={26} weight="duotone" />
                    </span>
                    <div>
                      <p style={{ margin: 0, fontSize: 21.5, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight }}>{activeCard.name}</p>
                      <p style={{ margin: '3px 0 0', fontSize: 15.5, lineHeight: 1.4, color: grey }}>{activeCard.subtitle}</p>
                    </div>
                  </div>

                  <ul style={{ margin: 0, padding: 0 }}>
                    {activeCard.highlights.map((item) => (
                      <li
                        key={item}
                        style={{ listStyle: 'none', borderTop: '1px solid rgba(10,61,55,0.12)', padding: '8px 0', fontSize: 16, lineHeight: 1.38, fontWeight: 600, color: green }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div style={{ margin: '10px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <p style={{ margin: 0, display: 'flex', gap: 8, alignItems: 'center', fontSize: 15, lineHeight: 1.4, fontWeight: 600, color: green }}>
                      <LottieVerifiedPulse size={26} />
                      <span>{activeCard.badge}</span>
                    </p>
                    <span style={{ fontSize: 13, fontWeight: 600, color: grey }}>
                      {activeIdx + 1} / {profileCards.length}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <div style={{ ...wrap, position: 'relative', zIndex: 3, padding: '0 clamp(20px, 3.4cqw, 48px)' }}>
        <motion.div
          className="sub-zhf"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.14, ease: EASE }}
          style={{ position: 'relative' }}
        >
          <div className="tsc" style={{ position: 'relative', background: '#FFFFFF', borderRadius: 8, boxShadow: hairlineShadow }}>
            <ol className="z3b" style={{ margin: 0, padding: 0, display: 'grid' }}>
              {highlightsStrip.map((item, idx) => {
                const StripIcon = stripIcons[idx] ?? Sparkle
                return (
                  <li key={item.title} style={{ listStyle: 'none', display: 'flex' }}>
                    <SpotlightCard
                      spotlightColor="rgba(230,194,88,0.14)"
                      style={{ flex: 1, borderTop: `3px solid ${gold}`, padding: '16px 8px 4px', borderRadius: '0 0 8px 8px' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <IconBadge size={34} radius={8} background="#FBF3DB" color={darkGold}>
                          <StripIcon size={17} weight="duotone" />
                        </IconBadge>
                        <h3 style={h3Small}>{item.title}</h3>
                      </div>
                      <p style={{ margin: '8px 0 0', fontSize: 16.5, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{item.text}</p>
                    </SpotlightCard>
                  </li>
                )
              })}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
