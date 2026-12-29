import { Buildings, ChalkboardTeacher, UserCircleCheck } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import heroPhoto from '../../../../assets/images/home/hero-architecture.jpg'
import { AnimatedShinyPill, BlurText, BorderBeam, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { darkGold, EASE, gold, green, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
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
    <section style={{ padding: '18px clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <div
          className="zh"
          style={{
            background: heroGradient,
            position: 'relative',
            overflow: 'hidden',
            color: '#FFFFFF',
            borderRadius: 8,
            boxShadow: '0 24px 56px -28px rgba(6,38,34,0.52)',
          }}
        >
          <DotPattern opacity={0.55} />
          <HeroScene3D opacity={0.44} />
          <div
            aria-hidden="true"
            className="zw"
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '56%',
              maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 26%, #000 58%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 26%, #000 58%)',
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
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(10,61,55,0.34) 0%, rgba(10,61,55,0.16) 55%, rgba(6,38,34,0.62) 100%)',
              }}
            />
          </div>

          <motion.div
            className="zhi"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            style={{ position: 'relative', zIndex: 2 }}
          >
            <p style={{ margin: '0 0 18px' }}>
              <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
            </p>
            <h1
              style={{
                margin: 0,
                fontWeight: 600,
                letterSpacing: '-0.02em',
                fontSize: 'clamp(33px, 4.6cqw, 65px)',
                lineHeight: 1.07,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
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
            <p style={{ margin: '22px 0 30px', maxWidth: 500, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.58, color: '#E8E0CC', textWrap: 'pretty' }}>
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
        </div>

        <motion.div
          className="zhf"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
          style={{ position: 'relative' }}
        >
          <div
            style={{
              position: 'relative',
              background: 'rgba(255,255,255,0.98)',
              borderRadius: 8,
              boxShadow: hairlineShadow,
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
                    <SpotlightCard
                      spotlightColor="rgba(230, 194, 88, 0.14)"
                      style={{ borderRadius: 8, display: 'flex' }}
                    >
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
          </div>
        </motion.div>
      </div>
    </section>
  )
}
