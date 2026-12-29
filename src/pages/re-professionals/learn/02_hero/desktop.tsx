import { ChatsCircle, Clock, FileText, MapPin, VideoCamera } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { EASE, gold, heroGradient, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero, topics } from './data'

const topicIcons = [MapPin, FileText, ChatsCircle, VideoCamera]

export default function LearnHeroDesktop() {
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
        <DotPattern opacity={0.46} gap={24} radius={1.6} color="rgba(244,220,139,0.22)" />
        <HeroScene3D variant="helix" opacity={0.48} />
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.1, ease: EASE }}
              style={{ margin: 0, padding: 0, display: 'grid', gap: 11, minWidth: 0 }}
            >
              {topics.map((topic, idx) => {
                const TopicIcon = topicIcons[idx] ?? MapPin
                return (
                  <li key={topic.title} style={{ listStyle: 'none' }}>
                    <SpotlightCard
                      spotlightColor="rgba(230,194,88,0.18)"
                      style={{
                        display: 'flex',
                        gap: 16,
                        alignItems: 'center',
                        background: 'rgba(255,255,255,0.09)',
                        backdropFilter: 'blur(8px)',
                        borderRadius: 8,
                        padding: '15px 20px',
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
                          background: 'rgba(230,194,88,0.16)',
                          color: gold,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <TopicIcon size={22} weight="duotone" />
                      </span>
                      <span>
                        <strong style={{ display: 'block', fontSize: 19.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: '#FFFFFF' }}>
                          {topic.title}
                        </strong>
                        <span style={{ display: 'block', marginTop: 2, fontSize: 16.5, lineHeight: 1.4, color: '#D9E3DF' }}>{topic.subtitle}</span>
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
