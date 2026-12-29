import { Check } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { CompanyLinkBadge, CompanyOfferIconChip, CompanyOfferIllustration } from '../../../../shared/CompanyOfferIllustrations'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { body, darkGold, green, h2, h3, lead, sectionStyle, textLink, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button } from '../../../../shared/ui'
import { closing, eyebrow, intro, offers, title } from './data'

export default function CompaniesDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <p
            style={{
              margin: '0 0 12px',
              color: darkGold,
              fontSize: 17,
              lineHeight: 1.4,
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </p>
          <h2 style={h2}>{title}</h2>
          <p style={lead}>{intro}</p>
        </Reveal>

        <div className="zrl" style={{ display: 'grid', marginTop: 'clamp(28px, 2.8cqw, 42px)' }}>
          {offers.map((offer, idx) => {
            const isRight = idx === 1
            const loopPoints = isRight ? [...offer.points, ...offer.points] : offer.points
            return (
              <SpotlightCard
                key={offer.title}
                className="fare-card"
                spotlightColor={idx === 0 ? 'rgba(230,194,88,0.18)' : 'rgba(27,118,107,0.14)'}
                style={{
                  background: offer.background,
                  color: green,
                  borderRadius: 8,
                  borderTop: idx === 0 ? '3px solid #E6C258' : '3px solid #1B766B',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ padding: 'clamp(22px, 2.8cqw, 36px) clamp(20px, 2.8cqw, 38px)', flex: 1 }}>
                  <CompanyOfferIllustration index={idx} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <CompanyOfferIconChip index={idx} />
                    <p style={{ margin: 0, fontSize: 17, lineHeight: 1.35, fontWeight: 600, color: idx === 0 ? darkGold : green }}>
                      {offer.label}
                    </p>
                  </div>
                  <h3 style={h3}>{offer.title}</h3>
                  <p style={{ ...body, margin: '10px 0 0', color: offer.textColor }}>{offer.text}</p>
                  <ul style={{ margin: '20px 0 0', padding: 0 }}>
                    {offer.links.map((link) => (
                      <li key={link.label} style={{ listStyle: 'none', borderTop: '1px solid rgba(10,61,55,0.22)', padding: '13px 0' }}>
                        <SmartLink href={link.href} className="co-link" style={{ display: 'block', color: green, textDecoration: 'none' }}>
                          <span
                            className="co-link-title"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 10,
                              fontSize: 21,
                              lineHeight: 1.28,
                              fontWeight: 600,
                              letterSpacing: tight,
                              textDecoration: 'underline',
                              textDecorationThickness: 1.75,
                              textUnderlineOffset: 5,
                            }}
                          >
                            <CompanyLinkBadge label={link.label} />
                            <span>{link.label}</span>
                            <ArrowIcon size={16} />
                          </span>
                          <span style={{ display: 'block', marginTop: 5, fontSize: 17.5, lineHeight: 1.45, color: offer.textColor }}>{link.text}</span>
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                  {isRight && offer.points.length > 0 && (
                    <div
                      style={{
                        marginTop: 4,
                        height: 162,
                        overflow: 'hidden',
                        maskImage: 'linear-gradient(180deg, transparent, #000 18%, #000 82%, transparent)',
                        WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 18%, #000 82%, transparent)',
                      }}
                    >
                      <motion.ul
                        animate={{ y: ['0%', '-50%'] }}
                        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                        style={{ margin: 0, padding: 0, display: 'grid', gap: 8 }}
                      >
                        {loopPoints.map((point, pIdx) => (
                          <li
                            key={`${point}-${pIdx}`}
                            style={{
                              listStyle: 'none',
                              background: 'rgba(255,255,255,0.88)',
                              border: '1px solid rgba(10,61,55,0.1)',
                              borderRadius: 8,
                              padding: '11px 14px',
                              fontSize: 16.5,
                              lineHeight: 1.4,
                              fontWeight: 600,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 10,
                            }}
                          >
                            <Check aria-hidden="true" size={16} weight="bold" style={{ color: '#1B766B', flex: 'none' }} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </motion.ul>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: '14px 30px', alignItems: 'center', justifyContent: 'space-between' }}>
            <p style={{ margin: 0, fontSize: 'clamp(22px, 2cqw, 28px)', lineHeight: 1.22, fontWeight: 600, letterSpacing: tight, color: green }}>{closing.text}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px', alignItems: 'center' }}>
              <Button href={closing.call.href} external>
                {closing.call.label}
              </Button>
              <SmartLink href={closing.path.href} className="fare-link" style={textLink(green)}>
                <span>{closing.path.label}</span>
                <ArrowIcon size={16} />
              </SmartLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
