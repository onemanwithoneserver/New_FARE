import { Buildings, ChalkboardTeacher, Compass, SealCheck, UserCircleCheck } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import heroPhoto from '../../../../assets/images/home/hero-architecture.jpg'
import { AnimatedShinyPill, BlurText, BorderBeam, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { HeroIcon3D, HeroScene3D } from '../../../../shared/HeroScene3D'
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
        <DotPattern opacity={0.48} gap={22} color="rgba(91,183,173,0.22)" />
        <HeroScene3D variant="skyline" accent="#5BB7AD" opacity={0.5} />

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
              style={{ position: 'relative', justifySelf: 'end', width: '100%', maxWidth: 530, perspective: 1200 }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: '-20px -20px -20px -24px',
                  background: 'radial-gradient(circle at 60% 45%, rgba(230,194,88,0.22) 0%, rgba(36,138,110,0.22) 48%, transparent 74%)',
                  filter: 'blur(24px)',
                  pointerEvents: 'none',
                }}
              />
              <GsapFloat y={7} duration={4.8} style={{ position: 'relative' }}>
                <motion.div
                  initial={{ rotateY: -5, rotateX: 2 }}
                  whileHover={{ rotateY: 0, rotateX: 0, scale: 1.015 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                  style={{
                    position: 'relative',
                    transformStyle: 'preserve-3d',
                    borderRadius: 8,
                    padding: 10,
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(6,38,34,0.68) 100%)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.18)',
                    boxShadow: '0 34px 72px -22px rgba(2,16,14,0.78), 0 14px 32px -12px rgba(2,16,14,0.48)',
                  }}
                >
                  <BorderBeam duration={10} borderRadius={8} />
                  <div
                    style={{
                      position: 'relative',
                      borderRadius: 4,
                      overflow: 'hidden',
                      background: '#062622',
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
                        background: 'linear-gradient(180deg, rgba(6,38,34,0.08) 0%, rgba(6,38,34,0.16) 58%, rgba(6,38,34,0.58) 100%)',
                        pointerEvents: 'none',
                      }}
                    />

                    <motion.div
                      aria-hidden="true"
                      animate={{ rotateY: [0, 360] }}
                      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                      style={{
                        position: 'absolute',
                        right: 14,
                        top: 14,
                        zIndex: 2,
                        width: 42,
                        height: 42,
                        borderRadius: 8,
                        background: 'rgba(6, 38, 34, 0.78)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(230,194,88,0.36)',
                        boxShadow: '0 10px 22px -8px rgba(2,16,14,0.55)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: gold,
                      }}
                    >
                      <Compass size={21} weight="duotone" />
                    </motion.div>

                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: 14,
                        bottom: 14,
                        zIndex: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 68,
                          height: 68,
                          borderRadius: 8,
                          background: 'rgba(6, 38, 34, 0.84)',
                          backdropFilter: 'blur(12px)',
                          WebkitBackdropFilter: 'blur(12px)',
                          border: '1px solid rgba(230, 194, 88, 0.42)',
                          boxShadow: '0 14px 30px -12px rgba(2,16,14,0.7)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <HeroIcon3D size={64} accent="#5BB7AD" />
                      </div>
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 8,
                          background: 'rgba(6, 38, 34, 0.8)',
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                          border: '1px solid rgba(230,194,88,0.38)',
                          color: gold,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <SealCheck size={20} weight="duotone" />
                      </motion.span>
                    </div>
                  </div>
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
