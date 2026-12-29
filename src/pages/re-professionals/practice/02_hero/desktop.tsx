import { Clock } from 'lucide-react'
import { motion } from 'motion/react'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, EASE, gold, green, hairlineShadow, ring, tight, wrap } from '../../../../shared/theme'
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
              background: `linear-gradient(135deg, #08302C 0%, ${green} 56%, #0F4741 100%)`,
              position: 'relative',
              overflow: 'hidden',
              color: '#FFFFFF',
              borderRadius: 20,
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
            }}
          >
            <div className="thb frh" style={{ position: 'relative', display: 'grid', alignItems: 'center' }}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                style={{ minWidth: 0 }}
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
                    fontSize: 'clamp(34px, 4.1cqw, 58px)',
                    lineHeight: 1.07,
                    color: '#FFFFFF',
                    textWrap: 'balance',
                  }}
                >
                  {hero.headlineLead}
                  <span style={{ display: 'block', color: gold }}>{hero.headlineHighlight}</span>
                </h1>
                <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
                  {hero.intro}
                </p>
                <Button href={hero.cta.href} tone="gold">
                  {hero.cta.label}
                </Button>
                <p style={{ margin: '18px 0 0', display: 'flex', gap: 9, alignItems: 'center', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: gold }}>
                  <Clock aria-hidden="true" size={19} strokeWidth={2} style={{ color: gold, flex: 'none' }} />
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
                      background: msg.side === 'agent' ? '#5BB7AD' : '#FFFFFF',
                      borderRadius: msg.side === 'agent' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                      width: 'fit-content',
                      maxWidth: '86%',
                      padding: '12px 17px',
                      fontSize: 17.5,
                      lineHeight: 1.42,
                      fontWeight: 600,
                      color: green,
                    }}
                  >
                    {msg.text}
                  </p>
                ))}
                <div
                  style={{
                    marginTop: 8,
                    background: gold,
                    color: green,
                    borderRadius: 14,
                    padding: '16px 20px',
                    display: 'flex',
                    gap: 20,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>
                    <strong style={{ display: 'block', fontSize: 19.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight }}>
                      {mockCall.feedbackTitle}
                    </strong>
                    <span style={{ display: 'block', marginTop: 2, fontSize: 16.5, lineHeight: 1.4, color: '#3B3410' }}>{mockCall.feedbackNote}</span>
                  </span>
                  <span style={{ fontSize: 36, lineHeight: 1.1, fontWeight: 600, letterSpacing: '-0.02em' }}>{mockCall.score}</span>
                </div>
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
            style={{ display: 'grid', background: '#FFFFFF', borderRadius: 18, boxShadow: `${ring(0.1)}, ${hairlineShadow}` }}
          >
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
