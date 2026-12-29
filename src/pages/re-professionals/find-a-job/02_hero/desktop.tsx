import { Buildings, Clock, FileText, Sparkle, Target, UserCircle } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { LottieVerifiedPulse } from '../../../../shared/AnimatedIllustrations'
import { AnimatedShinyPill, BlurText, BorderBeam, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { GsapFloat } from '../../../../shared/motion'
import { darkGold, EASE, gold, green, grey, hairlineShadow, heroGradient, h3Small, tight, wrap } from '../../../../shared/theme'
import { Button, IconBadge } from '../../../../shared/ui'
import { hero, highlightsStrip, profilePreview, resumePreview } from './data'

const stripIcons = [Sparkle, Buildings, Target]

export default function FindAJobHeroDesktop() {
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
        <DotPattern opacity={0.5} gap={20} color="rgba(230,194,88,0.2)" />
        <HeroScene3D variant="steps" opacity={0.46} />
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
                <BlurText delay={0.14} style={{ color: gold }}>
                  {hero.headlineHighlight}
                </BlurText>
              </h1>
              <p style={{ margin: '22px 0 28px', maxWidth: 470, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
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
              className="jhv"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              style={{ position: 'relative' }}
            >
              <div
                className="jrs"
                style={{
                  boxSizing: 'border-box',
                  border: '1.5px solid rgba(143,199,190,0.48)',
                  borderRadius: 8,
                  background: 'rgba(6,38,34,0.82)',
                  backdropFilter: 'blur(8px)',
                  padding: '24px 24px 32px',
                }}
              >
                <p style={{ margin: '0 0 12px', fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: '#B9DDD8', display: 'flex', alignItems: 'center', gap: 7 }}>
                  <FileText aria-hidden="true" size={17} weight="duotone" />
                  <span>{resumePreview.label}</span>
                </p>
                <p style={{ margin: 0, fontSize: 20, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: '#D9E3DF' }}>{resumePreview.role}</p>
                <p style={{ margin: '3px 0 6px', fontSize: 16.5, lineHeight: 1.4, color: '#D9E3DF' }}>{resumePreview.experience}</p>
                {resumePreview.bars.map((width) => (
                  <span
                    key={width}
                    aria-hidden="true"
                    style={{ display: 'block', width, height: 9, borderRadius: 4, background: 'rgba(143,199,190,0.28)', marginTop: 13 }}
                  />
                ))}
              </div>

              <div className="jpf">
                <GsapFloat y={7} duration={4.5}>
                  <div
                    style={{
                      position: 'relative',
                      boxSizing: 'border-box',
                      background: '#FFFFFF',
                      color: green,
                      borderRadius: 8,
                      border: '1px solid rgba(10,61,55,0.1)',
                      padding: '24px 24px 22px',
                      boxShadow: hairlineShadow,
                    }}
                  >
                    <BorderBeam duration={10} borderRadius={8} />
                    <p style={{ margin: '0 0 14px', fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{profilePreview.label}</p>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 16 }}>
                      <span
                        aria-hidden="true"
                        style={{
                          flex: 'none',
                          width: 54,
                          height: 54,
                          borderRadius: '50%',
                          background: '#DFF0EC',
                          color: green,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <UserCircle size={30} weight="duotone" />
                      </span>
                      <div>
                        <p style={{ margin: 0, fontSize: 22, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight }}>{profilePreview.name}</p>
                        <p style={{ margin: '3px 0 0', fontSize: 16, lineHeight: 1.4, color: grey }}>{profilePreview.subtitle}</p>
                      </div>
                    </div>
                    <ul style={{ margin: 0, padding: 0 }}>
                      {profilePreview.highlights.map((item) => (
                        <li
                          key={item}
                          style={{ listStyle: 'none', borderTop: '1px solid rgba(10,61,55,0.14)', padding: '8px 0', fontSize: 16.5, lineHeight: 1.38, fontWeight: 600, color: green }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p style={{ margin: '10px 0 0', display: 'flex', gap: 8, alignItems: 'center', fontSize: 15.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                      <LottieVerifiedPulse size={28} />
                      <span>{profilePreview.badge}</span>
                    </p>
                  </div>
                </GsapFloat>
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
            <BorderBeam duration={12} borderRadius={8} />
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
