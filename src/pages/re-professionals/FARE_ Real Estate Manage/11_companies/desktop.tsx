import { Check, TrendUp, UserPlus } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { body, darkGold, gold, green, h2, h3, lead, sectionStyle, textLink, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge } from '../../../../shared/ui'
import { closing, eyebrow, intro, offers, title } from './data'

const offerIcons = [UserPlus, TrendUp]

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
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: gold, flex: 'none' }} />
            <span>{eyebrow}</span>
          </p>
          <h2 style={h2}>{title}</h2>
          <p style={lead}>{intro}</p>
        </Reveal>

        <div className="zrl" style={{ display: 'grid', marginTop: 'clamp(28px, 2.8cqw, 42px)' }}>
          {offers.map((offer, idx) => {
            const OfferIcon = offerIcons[idx] ?? UserPlus
            return (
              <Reveal key={offer.title} delay={idx * 0.06} style={{ display: 'grid' }}>
                <SpotlightCard
                  className="fare-card"
                  spotlightColor={idx === 0 ? 'rgba(230,194,88,0.18)' : 'rgba(27,118,107,0.14)'}
                  style={{
                    background: offer.background,
                    color: green,
                    borderRadius: 8,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 16px 36px -22px rgba(6,38,34,0.14)',
                  }}
                >
                  <div style={{ padding: 'clamp(26px, 3cqw, 44px) clamp(20px, 3cqw, 42px)', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <IconBadge
                        size={38}
                        radius={8}
                        background="#FFFFFF"
                        color={idx === 0 ? darkGold : green}
                      >
                        <OfferIcon size={19} weight="duotone" />
                      </IconBadge>
                      <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.35, fontWeight: 600, color: idx === 0 ? darkGold : green }}>{offer.label}</p>
                    </div>
                    <h3 style={h3}>{offer.title}</h3>
                    <p style={{ ...body, margin: '10px 0 0', color: offer.textColor }}>{offer.text}</p>
                    <ul style={{ margin: '22px 0 0', padding: 0 }}>
                      {offer.links.map((link) => (
                        <li key={link.label} style={{ listStyle: 'none', borderTop: '1px solid rgba(10,61,55,0.09)', padding: '14px 0' }}>
                          <a href={link.href} className="co-link" style={{ display: 'block', color: green, textDecoration: 'none' }}>
                            <span
                              className="co-link-title"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 8,
                                fontSize: 21,
                                lineHeight: 1.28,
                                fontWeight: 600,
                                letterSpacing: tight,
                                textDecoration: 'underline',
                                textDecorationThickness: 1.75,
                                textUnderlineOffset: 5,
                              }}
                            >
                              <span>{link.label}</span>
                              <ArrowIcon size={16} />
                            </span>
                            <span style={{ display: 'block', marginTop: 5, fontSize: 17, lineHeight: 1.45, color: offer.textColor }}>{link.text}</span>
                          </a>
                        </li>
                      ))}
                      {offer.points.map((point) => (
                        <li
                          key={point}
                          style={{
                            listStyle: 'none',
                            borderTop: '1px solid rgba(10,61,55,0.09)',
                            padding: '12px 0',
                            fontSize: 18,
                            lineHeight: 1.42,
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
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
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
              <a href={closing.path.href} className="fare-link" style={textLink(green)}>
                <span>{closing.path.label}</span>
                <ArrowIcon size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
