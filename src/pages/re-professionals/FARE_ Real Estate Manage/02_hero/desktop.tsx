import { Buildings, ChalkboardTeacher, SealCheck, UserCircleCheck } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import heroPhoto from '../../../../assets/images/home/hero-architecture.jpg'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { darkGold, EASE, gold, green, heroGradient, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge } from '../../../../shared/ui'
import { audiences, hero } from './data'

const audienceIcons = [UserCircleCheck, Buildings, ChalkboardTeacher]

function scrollToAnchor(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  e.preventDefault()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(href.slice(1))?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}

export default function HeroDesktop() {
  return (
    <section style={{ padding: 0 }}>
      <div
        className="zh zh-full"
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
          className="zhero-grid"
          style={{ ...wrap, position: 'relative', zIndex: 2, display: 'grid', alignItems: 'center' }}
        >
          <motion.div
            className="zhi"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ position: 'relative', zIndex: 2, maxWidth: 'none' }}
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
                {hero.headline.map((text) => (
                  <span key={text} style={{ display: 'block' }}>
                    {text}
                  </span>
                ))}
                <BlurText delay={0.14} style={{ display: 'block', color: gold }}>
                  {hero.highlight}
                </BlurText>
              </h1>
              <p
                style={{
                  margin: '22px 0 30px',
                  maxWidth: 490,
                  fontSize: 'clamp(18px, 1.55cqw, 20.5px)',
                  lineHeight: 1.56,
                  color: '#E6DCC4',
                  textWrap: 'pretty',
                }}
              >
                {hero.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Button href={hero.register.href} tone="gold">
                  {hero.register.label}
                </Button>
                <Button href={hero.quiz.href} tone="ghost" arrow={false}>
                  {hero.quiz.label}
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="zh-visual"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              style={{ position: 'relative', justifySelf: 'end', width: '100%', maxWidth: 530 }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: '-16px -18px',
                  background: 'radial-gradient(circle at 58% 48%, rgba(230,194,88,0.16) 0%, rgba(27,118,107,0.18) 52%, transparent 74%)',
                  filter: 'blur(22px)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  borderRadius: 8,
                  overflow: 'hidden',
                  background: '#062622',
                  boxShadow: '0 26px 56px -22px rgba(2,16,14,0.68)',
                }}
              >
                <img
                  src={heroPhoto}
                  alt=""
                  loading="eager"
                  decoding="async"
                  style={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    aspectRatio: '16 / 11',
                    objectFit: 'cover',
                    objectPosition: 'center',
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(6,38,34,0.04) 0%, rgba(6,38,34,0.12) 56%, rgba(6,38,34,0.52) 100%)',
                    pointerEvents: 'none',
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: 16,
                    bottom: 14,
                    zIndex: 2,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'rgba(6, 38, 34, 0.84)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(230, 194, 88, 0.34)',
                    color: '#FFFFFF',
                    fontSize: 13.5,
                    fontWeight: 600,
                  }}
                >
                  <SealCheck size={16} weight="duotone" style={{ color: gold, flex: 'none' }} />
                  <span>{hero.eyebrow}</span>
                </div>
              </div>
            </motion.div>
        </div>
      </div>

      <div style={{ ...wrap, position: 'relative', zIndex: 3, padding: '0 clamp(20px, 3.4cqw, 48px)' }}>
        <motion.div
          className="zhf"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
          style={{
            position: 'relative',
            margin: '-116px 0 0',
            background: 'rgba(255,255,255,0.98)',
            borderRadius: 8,
            border: '1px solid rgba(10,61,55,0.1)',
            boxShadow: '0 18px 42px -24px rgba(6,38,34,0.18)',
          }}
        >
          <ul
            className="zau"
            style={{
              margin: 0,
              display: 'grid',
            }}
          >
            {audiences.map((audience, idx) => {
              const IconComp = audienceIcons[idx] ?? UserCircleCheck
              return (
                <li key={audience.label} style={{ listStyle: 'none', display: 'grid' }}>
                  <SpotlightCard spotlightColor="rgba(230, 194, 88, 0.14)" style={{ borderRadius: 8, display: 'flex' }}>
                    <a
                      className="zal"
                      href={audience.href}
                      onClick={scrollToAnchor}
                      style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        textDecoration: 'none',
                        color: green,
                        borderTop: `3px solid ${gold}`,
                        padding: '16px 8px 6px',
                        borderRadius: '0 0 8px 8px',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                        <IconBadge size={34} radius={8} background="#FBF3DB" color={darkGold}>
                          <IconComp size={18} weight="duotone" />
                        </IconBadge>
                        <span style={{ fontSize: 16.5, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{audience.label}</span>
                      </span>
                      <span
                        style={{
                          margin: '12px 0 16px',
                          fontSize: 'clamp(21px, 1.85cqw, 26px)',
                          lineHeight: 1.22,
                          fontWeight: 600,
                          letterSpacing: tight,
                          textWrap: 'balance',
                        }}
                      >
                        {audience.quote}
                      </span>
                      <span
                        className="zak"
                        style={{
                          marginTop: 'auto',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 7,
                          fontSize: 16.5,
                          lineHeight: 1.4,
                          fontWeight: 600,
                          color: green,
                          textDecoration: 'underline',
                          textDecorationThickness: 1.75,
                          textUnderlineOffset: 5,
                        }}
                      >
                        <span>{audience.action}</span>
                        <ArrowIcon size={15} />
                      </span>
                    </a>
                  </SpotlightCard>
                </li>
              )
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
