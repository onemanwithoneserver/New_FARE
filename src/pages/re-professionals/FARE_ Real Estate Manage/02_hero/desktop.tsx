import { Buildings, ChalkboardTeacher, Compass, UserCircleCheck } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import heroPhoto from '../../../../assets/images/home/hero-architecture.jpg'
import { LottieOrbitCompass } from '../../../../shared/AnimatedIllustrations'
import { AnimatedShinyPill, BlurText, BorderBeam, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { GsapFloat } from '../../../../shared/motion'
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
        <DotPattern opacity={0.45} />
        <HeroScene3D opacity={0.42} />

        <div
          aria-hidden="true"
          className="zw"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '58%',
            opacity: 0.24,
            maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 30%, #000 72%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 30%, #000 72%)',
          }}
        >
          <img
            src={heroPhoto}
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center right',
              filter: 'hue-rotate(-14deg) saturate(1.06)',
            }}
          />
        </div>

        <div
          className="zhero-grid"
          style={{ ...wrap, position: 'relative', zIndex: 2, display: 'grid', alignItems: 'center' }}
        >
          <motion.div
            className="zhi"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            style={{ position: 'relative', zIndex: 2, maxWidth: 'none' }}
          >
              <p style={{ margin: '0 0 18px' }}>
                <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
              </p>
              <h1
                style={{
                  margin: 0,
                  fontWeight: 600,
                  letterSpacing: '-0.022em',
                  fontSize: 'clamp(33px, 4.3cqw, 62px)',
                  lineHeight: 1.07,
                  color: '#FFFFFF',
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
                  maxWidth: 510,
                  fontSize: 'clamp(18px, 1.5cqw, 20.5px)',
                  lineHeight: 1.58,
                  color: '#E8E0CC',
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
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              style={{ position: 'relative', justifySelf: 'end', width: '100%', maxWidth: 520 }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: '-18px -18px -18px -22px',
                  background: 'radial-gradient(circle at 60% 45%, rgba(230,194,88,0.2) 0%, rgba(27,118,107,0.18) 45%, transparent 74%)',
                  filter: 'blur(20px)',
                  pointerEvents: 'none',
                }}
              />
              <GsapFloat y={7} duration={4.8} style={{ position: 'relative' }}>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 520 390"
                  style={{
                    position: 'absolute',
                    inset: '-16px -14px auto auto',
                    width: 140,
                    height: 140,
                    opacity: 0.45,
                    pointerEvents: 'none',
                    zIndex: 0,
                  }}
                >
                  <g stroke="#E6C258" strokeWidth="1.2" fill="none" strokeDasharray="4 5">
                    <rect x="340" y="14" width="160" height="160" rx="8" />
                    <circle cx="420" cy="94" r="54" />
                  </g>
                </svg>

                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    borderRadius: 8,
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.16)',
                    boxShadow: '0 32px 64px -20px rgba(2,16,14,0.72), 0 12px 26px -10px rgba(2,16,14,0.45)',
                    background: '#062622',
                  }}
                >
                  <img
                    src={heroPhoto}
                    alt=""
                    style={{
                      display: 'block',
                      width: '100%',
                      height: 'auto',
                      aspectRatio: '4 / 3',
                      objectFit: 'cover',
                      objectPosition: 'center',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(6,38,34,0.06) 0%, rgba(6,38,34,0.14) 60%, rgba(6,38,34,0.52) 100%)',
                      pointerEvents: 'none',
                    }}
                  />
                  <BorderBeam duration={11} borderRadius={8} />
                </div>

                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: -18,
                    bottom: 22,
                    zIndex: 2,
                    width: 64,
                    height: 64,
                    borderRadius: 8,
                    background: 'rgba(6, 38, 34, 0.92)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(230, 194, 88, 0.42)',
                    boxShadow: '0 18px 34px -12px rgba(2,16,14,0.65)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <LottieOrbitCompass size={50} />
                </div>

                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: [0, 10, -6, 0], scale: [1, 1.04, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    right: 16,
                    top: 16,
                    zIndex: 2,
                    width: 44,
                    height: 44,
                    borderRadius: 8,
                    background: 'rgba(6, 38, 34, 0.78)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: gold,
                  }}
                >
                  <Compass size={22} weight="duotone" />
                </motion.div>
              </GsapFloat>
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
          <BorderBeam duration={11} borderRadius={8} />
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
