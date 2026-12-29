import { ChatsCircle, Clock, FileText, MapPin, VideoCamera } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { EASE, gold, green, heroGradient, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero, topics } from './data'

const topicIcons = [MapPin, FileText, ChatsCircle, VideoCamera]

export default function LearnHeroDesktop() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  useEffect(() => {
    if (hoveredIdx !== null) return
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % topics.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [hoveredIdx])

  const currentIdx = hoveredIdx ?? activeIdx

  return (
    <section style={{ padding: 0 }}>
      <div
        className="zh thz"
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
        <div className="thb frh" style={{ ...wrap, position: 'relative', zIndex: 2, display: 'grid', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ minWidth: 0 }}
          >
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
            <Button href={hero.cta.href} tone="gold">
              {hero.cta.label}
            </Button>
            <p style={{ margin: '18px 0 0', display: 'flex', gap: 9, alignItems: 'center', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: gold }}>
              <Clock aria-hidden="true" size={20} weight="duotone" style={{ color: gold, flex: 'none' }} />
              <span>{hero.earlyNote}</span>
            </p>
          </motion.div>

          <motion.ul
            className="pvi"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            style={{ margin: 0, padding: 0, display: 'grid', gap: 10, minWidth: 0 }}
          >
            {topics.map((topic, idx) => {
              const TopicIcon = topicIcons[idx] ?? MapPin
              const isActive = currentIdx === idx
              return (
                <li
                  key={topic.title}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setActiveIdx(idx)}
                  style={{ listStyle: 'none', cursor: 'pointer' }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(230,194,88,0.16)"
                    style={{
                      display: 'flex',
                      gap: 16,
                      alignItems: 'center',
                      background: isActive ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)',
                      border: isActive ? `1px solid ${gold}` : '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 8,
                      padding: '15px 18px',
                      transition: 'background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
                      transform: isActive ? 'translateX(4px)' : 'translateX(0px)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="fare-icon-badge"
                      style={{
                        flex: 'none',
                        width: 44,
                        height: 44,
                        borderRadius: 8,
                        background: isActive ? gold : 'rgba(230,194,88,0.16)',
                        color: isActive ? green : gold,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.25s ease, color 0.25s ease',
                      }}
                    >
                      <TopicIcon size={22} weight="duotone" />
                    </span>
                    <span style={{ minWidth: 0, flex: 1 }}>
                      <strong style={{ display: 'block', fontSize: 19.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: '#FFFFFF' }}>
                        {topic.title}
                      </strong>
                      <span style={{ display: 'block', marginTop: 2, fontSize: 16.5, lineHeight: 1.4, color: '#D9E3DF' }}>{topic.subtitle}</span>
                    </span>
                    <span
                      style={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: isActive ? gold : 'rgba(217,227,223,0.45)',
                        flex: 'none',
                      }}
                    >
                      0{idx + 1}
                    </span>
                  </SpotlightCard>
                </li>
              )
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
