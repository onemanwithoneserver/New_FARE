import { Check, TrendingUp, UserPlus } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { body, darkGold, gold, green, h2, h3, lead, line, ring, sectionStyle, textLink, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge } from '../../../../shared/ui'
import { closing, eyebrow, intro, offers, title } from './data'

const offerIcons = [UserPlus, TrendingUp]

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
                <div
                  className="fare-card"
                  style={{
                    background: offer.background,
                    color: green,
                    borderRadius: 18,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: ring(0.09),
                  }}
                >
                  <div style={{ padding: 'clamp(26px, 3cqw, 44px) clamp(20px, 3cqw, 42px)', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <IconBadge
                        size={36}
                        radius={10}
                        background="#FFFFFF"
                        color={idx === 0 ? darkGold : green}
                        borderColor="rgba(11,59,54,0.1)"
                      >
                        <OfferIcon size={17} strokeWidth={1.9} />
                      </IconBadge>
                      <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.35, fontWeight: 600, color: idx === 0 ? darkGold : green }}>{offer.label}</p>
                    </div>
                    <h3 style={h3}>{offer.title}</h3>
                    <p style={{ ...body, margin: '10px 0 0', color: offer.textColor }}>{offer.text}</p>
                    <ul style={{ margin: '22px 0 0', padding: 0 }}>
                      {offer.links.map((link) => (
                        <li key={link.label} style={{ listStyle: 'none', borderTop: line(0.22), padding: '14px 0' }}>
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
                            borderTop: line(0.22),
                            padding: '12px 0',
                            fontSize: 18,
                            lineHeight: 1.42,
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                          }}
                        >
                          <Check aria-hidden="true" size={16} strokeWidth={2.4} style={{ color: '#1F7A70', flex: 'none' }} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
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
