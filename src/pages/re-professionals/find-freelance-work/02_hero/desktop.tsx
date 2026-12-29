import { Clock } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { HyderabadRingRouteVisual } from '../../../../shared/HyderabadRingRoute'
import { GsapFloat } from '../../../../shared/motion'
import { EASE, gold, heroGradient, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero } from './data'

export default function FreelanceHeroDesktop() {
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
        <DotPattern opacity={0.46} gap={28} color="rgba(91,183,173,0.2)" />
        <HeroScene3D variant="radar" opacity={0.34} style={{ width: '58%' }} />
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

            <motion.div
              className="fmp"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              style={{ minWidth: 0, position: 'relative' }}
            >
              <GsapFloat y={6} duration={5} style={{ position: 'relative' }}>
                <HyderabadRingRouteVisual distances={hero.distances} />
              </GsapFloat>
            </motion.div>
        </div>
      </div>
    </section>
  )
}
