import { Building2, GraduationCap, UserCheck } from 'lucide-react'
import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import heroPhoto from '../../../../assets/images/home/hero-architecture.jpg'
import { darkGold, EASE, gold, green, hairlineShadow, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge } from '../../../../shared/ui'
import { audiences, hero } from './data'

const audienceIcons = [UserCheck, Building2, GraduationCap]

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
            background: `linear-gradient(135deg, #08302C 0%, ${green} 52%, #0F4741 100%)`,
            position: 'relative',
            overflow: 'hidden',
            color: '#FFFFFF',
            borderRadius: 20,
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          }}
        >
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
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center right' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(11,59,54,0.18) 0%, rgba(11,59,54,0.05) 55%, rgba(11,59,54,0.52) 100%)',
              }}
            />
          </div>

          <motion.div
            className="zhi"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            style={{ position: 'relative' }}
          >
            <p
              style={{
                margin: '0 0 18px',
                color: gold,
                fontSize: 17,
                lineHeight: 1.35,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
              }}
            >
              <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: gold, flex: 'none' }} />
              <span>{hero.eyebrow}</span>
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
              <span style={{ display: 'block', color: gold }}>{hero.highlight}</span>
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
          <ul
            className="zau"
            style={{
              margin: 0,
              background: '#FFFFFF',
              borderRadius: 18,
              boxShadow: `0 0 0 1px rgba(11,59,54,0.09), ${hairlineShadow}`,
              display: 'grid',
            }}
          >
            {audiences.map((audience, idx) => {
              const IconComp = audienceIcons[idx] ?? UserCheck
              return (
                <li key={audience.label} style={{ listStyle: 'none', display: 'grid' }}>
                  <a
                    className="zal"
                    href={audience.href}
                    onClick={scrollToAnchor}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      textDecoration: 'none',
                      color: green,
                      borderTop: `3px solid ${gold}`,
                      padding: '16px 0 2px',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                      <IconBadge size={30} radius={8} background="#FAF3DD" color={darkGold} borderColor="rgba(138,102,32,0.16)">
                        <IconComp size={15} strokeWidth={2} />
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
                </li>
              )
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
