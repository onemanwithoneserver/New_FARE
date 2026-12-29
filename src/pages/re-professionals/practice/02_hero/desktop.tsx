import { Clock } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { AnimatedShinyPill, BlurText, BorderBeam, DotPattern } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { GsapFloat } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, EASE, gold, green, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero, jumpLinks, mockCall } from './data'

export default function PracticeHeroDesktop() {
  return (
    <>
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
            <HeroScene3D opacity={0.44} />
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
                  <span>{hero.durationNote}</span>
                </p>
              </motion.div>

              <motion.div
                className="pvi"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.1, ease: EASE }}
                style={{ display: 'grid', gap: 11, minWidth: 0 }}
              >
                {mockCall.messages.map((msg) => (
                  <p
                    key={msg.text}
                    style={{
                      margin: msg.side === 'agent' ? '0 0 0 auto' : 0,
                      background: msg.side === 'agent' ? '#61BEB4' : '#FFFFFF',
                      borderRadius: msg.side === 'agent' ? '8px 8px 4px 8px' : '8px 8px 8px 4px',
                      width: 'fit-content',
                      maxWidth: '86%',
                      padding: '12px 17px',
                      fontSize: 17.5,
                      lineHeight: 1.42,
                      fontWeight: 600,
                      color: green,
                      boxShadow: '0 8px 20px -12px rgba(6,38,34,0.35)',
                    }}
                  >
                    {msg.text}
                  </p>
                ))}
                <GsapFloat y={5} duration={4.4}>
                  <div
                    style={{
                      position: 'relative',
                      marginTop: 8,
                      background: `linear-gradient(135deg, ${gold} 0%, #F1D47C 100%)`,
                      color: green,
                      borderRadius: 8,
                      padding: '16px 20px',
                      display: 'flex',
                      gap: 20,
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      boxShadow: '0 14px 28px -14px rgba(6,38,34,0.45)',
                    }}
                  >
                    <BorderBeam colorFrom="#FFFFFF" colorTo={green} duration={8} borderRadius={8} />
                    <span>
                      <strong style={{ display: 'block', fontSize: 19.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight }}>
                        {mockCall.feedbackTitle}
                      </strong>
                      <span style={{ display: 'block', marginTop: 2, fontSize: 16.5, lineHeight: 1.4, color: '#3B3410' }}>{mockCall.feedbackNote}</span>
                    </span>
                    <span style={{ fontSize: 36, lineHeight: 1.1, fontWeight: 600, letterSpacing: '-0.02em' }}>{mockCall.score}</span>
                  </div>
                </GsapFloat>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: '#C9D6D2' }}>{mockCall.caption}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <div className="tds" style={{ position: 'relative', zIndex: 2 }}>
        <div style={wrap}>
          <nav
            className="pjp tdbx"
            aria-label="On this page"
            style={{ position: 'relative', display: 'grid', background: '#FFFFFF', borderRadius: 8, boxShadow: hairlineShadow }}
          >
            <BorderBeam duration={12} borderRadius={8} />
            {jumpLinks.map((item) => (
              <SmartLink key={item.href} href={item.href} style={{ display: 'block', padding: '16px 20px 15px', color: green, textDecoration: 'none' }}>
                <strong style={{ display: 'block', fontSize: 19.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight }}>{item.title}</strong>
                <span style={{ fontSize: 15, lineHeight: 1.4, color: darkGold, fontWeight: 600 }}>{item.subtitle}</span>
              </SmartLink>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}
