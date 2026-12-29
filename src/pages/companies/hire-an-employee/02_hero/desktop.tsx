import { CheckCircle, SealCheck, UserCircle } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import listDesktopImg from '../../../../assets/images/hire-an-employee/v2-list-d.jpg'
import listMobileImg from '../../../../assets/images/hire-an-employee/v2-list-m.jpg'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../../shared/AnimatedUI'
import { EASE, gold, green, grey, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { candidateLaneA, candidateLaneB, heroContent, type InfiniteCandidateCard } from './data'

function ApplicantStreamCard({ card, accent }: { card: InfiniteCandidateCard; accent: boolean }) {
  return (
    <div
      style={{
        boxSizing: 'border-box',
        background: accent ? 'rgba(255, 255, 255, 0.96)' : 'rgba(9, 54, 49, 0.88)',
        color: accent ? green : '#FFFFFF',
        border: accent ? '1px solid rgba(255,255,255,0.4)' : '1px solid rgba(143,199,190,0.28)',
        borderRadius: 8,
        padding: '13px 15px',
        boxShadow: '0 14px 28px -18px rgba(4,24,22,0.55)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <span
            aria-hidden="true"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: accent ? '#DFF0EC' : 'rgba(230,194,88,0.16)',
              color: accent ? green : gold,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <UserCircle size={19} weight="duotone" />
          </span>
          <div style={{ minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.25, fontWeight: 600, letterSpacing: tight, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {card.name}
            </p>
            <p style={{ margin: '1px 0 0', fontSize: 12.5, lineHeight: 1.3, color: accent ? grey : '#B9DDD8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {card.role}
            </p>
          </div>
        </div>
        <span
          style={{
            borderRadius: 999,
            background: accent ? '#FBF3DB' : 'rgba(230,194,88,0.2)',
            color: accent ? green : gold,
            fontSize: 12,
            fontWeight: 700,
            padding: '3px 8px',
            flex: 'none',
          }}
        >
          {card.match}
        </span>
      </div>
      <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.35, color: accent ? '#3F484A' : '#E6DCC4' }}>
        {card.exp} · {card.area}
      </p>
      <p style={{ margin: '8px 0 0', display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: accent ? '#1B766B' : gold }}>
        {accent ? <SealCheck aria-hidden="true" size={14} weight="fill" /> : <CheckCircle aria-hidden="true" size={14} weight="fill" />}
        <span>Identity checked</span>
      </p>
    </div>
  )
}

export default function HireEmployeeHeroDesktop() {
  const loopA = [...candidateLaneA, ...candidateLaneA]
  const loopB = [...candidateLaneB, ...candidateLaneB]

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
          <motion.div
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
              }}
            >
              <span className="hl">{heroContent.line1}</span>
              <span className="hl">{heroContent.line2}</span>
              <BlurText delay={0.14} style={{ display: 'block', color: gold }}>
                {heroContent.highlightLead}
                <span style={{ whiteSpace: 'nowrap' }}>{heroContent.highlightNoWrap}</span>
              </BlurText>
            </h1>
            <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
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

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            aria-label={heroContent.imageAlt}
            style={{
              position: 'relative',
              height: 368,
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 12,
              maskImage: 'linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)',
              WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)',
            }}
          >
            <div style={{ overflow: 'hidden', position: 'relative' }}>
              <motion.div
                animate={{ y: ['0%', '-50%'] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                style={{ display: 'grid', gap: 12 }}
              >
                {loopA.map((card, i) => (
                  <ApplicantStreamCard key={`a-${card.name}-${i}`} card={card} accent={i % 2 === 0} />
                ))}
              </motion.div>
            </div>

            <div style={{ overflow: 'hidden', position: 'relative' }}>
              <motion.div
                animate={{ y: ['-50%', '0%'] }}
                transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                style={{ display: 'grid', gap: 12 }}
              >
                {loopB.map((card, i) => (
                  <ApplicantStreamCard key={`b-${card.name}-${i}`} card={card} accent={i % 2 === 1} />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div style={{ ...wrap, position: 'relative', zIndex: 3, padding: '0 clamp(20px, 3.4cqw, 48px)' }}>
        <motion.figure
          className="sub-zhf"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          style={{ margin: 0, position: 'relative' }}
        >
          <div style={{ position: 'relative', background: '#FFFFFF', borderRadius: 8, border: '1px solid rgba(10,61,55,0.1)', overflow: 'hidden', boxShadow: hairlineShadow }}>
            <div className="cw">
              <img alt={heroContent.imageAlt} src={listDesktopImg} style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '2192 / 646' }} />
            </div>
            <div className="cs">
              <img alt={heroContent.imageAlt} src={listMobileImg} style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '716 / 856' }} />
            </div>
          </div>
          <figcaption style={{ marginTop: 13, fontSize: 15, lineHeight: 1.5, color: grey }}>{heroContent.caption}</figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
