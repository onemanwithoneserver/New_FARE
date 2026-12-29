import { Clock } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { RiveInteractiveAccent } from '../../../../shared/AnimatedIllustrations'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { GsapFloat } from '../../../../shared/motion'
import { EASE, gold, heroGradient, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero } from './data'

export default function FreelanceHeroDesktop() {
  return (
    <section style={{ padding: '18px clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <div
          className="zh thz"
          style={{
            background: heroGradient,
            position: 'relative',
            overflow: 'hidden',
            color: '#FFFFFF',
            borderRadius: 8,
            boxShadow: '0 24px 56px -28px rgba(6,38,34,0.52)',
          }}
        >
          <DotPattern opacity={0.5} />
          <HeroScene3D opacity={0.42} />
          <div className="thb frh" style={{ position: 'relative', zIndex: 2, display: 'grid', alignItems: 'center' }}>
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
              <GsapFloat y={7} duration={4.8}>
                <div style={{ position: 'relative' }}>
                  <RiveInteractiveAccent size={48} style={{ position: 'absolute', top: 10, right: 12, zIndex: 2 }} />
                  <svg aria-hidden="true" viewBox="0 0 560 400" style={{ display: 'block', width: '100%', height: 'auto', fontFamily: 'Figtree, sans-serif' }}>
                    <g stroke="#8FC7BE" strokeOpacity=".22">
                      <path d="M90 0V400" />
                      <path d="M210 0V400" />
                      <path d="M350 0V400" />
                      <path d="M470 0V400" />
                      <path d="M0 90H560" />
                      <path d="M0 180H560" />
                      <path d="M0 280H560" />
                      <path d="M0 350H560" />
                    </g>
                    <g fill="none" stroke="#FFFFFF" strokeOpacity=".18" strokeLinecap="round">
                      <path d="M-10 330C90 280 150 300 240 262S340 130 570 90" strokeWidth="17" />
                      <path d="M110 -10C200 90 232 200 226 410" strokeWidth="11" />
                    </g>
                    <g fill="none" stroke="#E6C258" strokeDasharray="5 8">
                      <circle cx="318" cy="200" r="66" strokeOpacity=".92" fill="#E6C258" fillOpacity=".1" />
                      <circle cx="318" cy="200" r="118" strokeOpacity=".64" />
                      <circle cx="318" cy="200" r="172" strokeOpacity=".36" />
                    </g>
                    <path d="M318 236c-24-30-34-46-34-62a34 34 0 0 1 68 0c0 16-10 32-34 62z" fill="#E6C258" />
                    <circle cx="318" cy="174" r="12" fill="#0A3D37" />
                    <g fill="#FFFFFF">
                      <circle cx="404" cy="124" r="9" />
                      <circle cx="214" cy="262" r="9" />
                      <circle cx="456" cy="304" r="9" />
                    </g>
                    {hero.distances.map((d) => (
                      <g key={d.label}>
                        <rect x={d.x} y={d.y} width={d.width} height="34" rx="17" fill="#FFFFFF" fillOpacity=".18" />
                        <text x={d.textX} y={d.textY} textAnchor="middle" fontSize="17" fontWeight="600" fill="#FFFFFF">
                          {d.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </GsapFloat>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
