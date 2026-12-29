import { motion } from 'motion/react'
import { AnimatedShinyPill, BlurText, BorderBeam, DotPattern } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { EASE, gold, grey, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import listDesktopImg from '../../../../assets/images/hire-an-employee/v2-list-d.jpg'
import listMobileImg from '../../../../assets/images/hire-an-employee/v2-list-m.jpg'
import { heroContent, profileWallCards } from './data'

export default function HireEmployeeHeroDesktop() {
  return (
    <section style={{ padding: 0 }}>
      <div
        className="hcp"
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
        <DotPattern opacity={0.46} gap={22} color="rgba(143,199,190,0.2)" />
        <HeroScene3D variant="cards3d" opacity={0.46} />
        <div
          aria-hidden="true"
          className="tw"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '50%',
            maskImage: 'linear-gradient(90deg, transparent, #000 34%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 34%)',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 900 900"
            preserveAspectRatio="xMidYMid slice"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          >
            <g transform="rotate(-9 450 450) translate(-20 -40)">
              {profileWallCards.map((c) => (
                <g key={`${c.x}-${c.y}`}>
                  <g
                    opacity={c.opacity}
                    fill="none"
                    stroke={c.verified ? '#E6C258' : '#8FC7BE'}
                    strokeWidth={c.verified ? 2 : 1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x={c.x}
                      y={c.y}
                      width="104"
                      height="132"
                      rx="11"
                      fill={c.verified ? 'rgba(230,194,88,.14)' : 'rgba(255,255,255,.03)'}
                    />
                    <circle cx={c.x + 52} cy={c.y + 44} r={c.headR} />
                    <path d={`M${c.x + 25} ${c.y + 90}c2 -15 12 -22 27 -22s25 7 27 22`} />
                    <path d={`M${c.x + 20} ${c.y + 105}h${c.line1}M${c.x + 20} ${c.y + 117}h${c.line2}`} />
                  </g>
                  {c.verified && (
                    <>
                      <circle cx={c.x + 97} cy={c.y + 9} r="14" fill="#E6C258" />
                      <path
                        d={`M${c.x + 90.5} ${c.y + 9.5}l4.5 4.5 8.5 -9`}
                        fill="none"
                        stroke="#0A3D37"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </>
                  )}
                </g>
              ))}
            </g>
          </svg>
        </div>

        <div style={{ ...wrap, position: 'relative', zIndex: 2 }}>
          <motion.div
            className="hci"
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
            <p style={{ margin: '22px 0 28px', maxWidth: 500, fontSize: 21, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>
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
        </div>
      </div>

      <div style={{ ...wrap, position: 'relative', zIndex: 3, padding: '0 clamp(20px, 3.4cqw, 48px)' }}>
        <motion.figure
          className="hcf"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          style={{ margin: 0, position: 'relative' }}
        >
          <div style={{ position: 'relative', background: '#FFFFFF', borderRadius: 8, border: '1px solid rgba(10,61,55,0.1)', overflow: 'hidden', boxShadow: hairlineShadow }}>
            <BorderBeam duration={11} borderRadius={8} />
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
