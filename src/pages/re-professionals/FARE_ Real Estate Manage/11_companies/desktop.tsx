import { CheckCircle } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { CompanyLinkBadge, CompanyOfferIconChip, CompanyOfferIllustration } from '../../../../shared/CompanyOfferIllustrations'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { body, darkGold, gold, green, h2, h3, lead, sectionStyle, textLink, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button } from '../../../../shared/ui'
import { closing, eyebrow, intro, offers, title } from './data'

export default function CompaniesDesktop() {
  const [focusTrack, setFocusTrack] = useState<'all' | 0 | 1>('all')
  const [activePoint, setActivePoint] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActivePoint((prev) => (prev + 1) % 3)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [])

  const trackTabs: Array<{ key: 'all' | 0 | 1; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 0, label: offers[0].label },
    { key: 1, label: offers[1].label },
  ]

  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '18px 28px',
            }}
          >
            <div>
              <p
                style={{
                  margin: '0 0 10px',
                  color: darkGold,
                  fontSize: 16,
                  lineHeight: 1.35,
                  fontWeight: 600,
                }}
              >
                {eyebrow}
              </p>
              <h2 style={h2}>{title}</h2>
              <p style={lead}>{intro}</p>
            </div>

            <div
              role="group"
              aria-label={eyebrow}
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                gap: 6,
                padding: 4,
                borderRadius: 999,
                border: '1px solid rgba(10,61,55,0.12)',
              }}
            >
              {trackTabs.map((tab) => {
                const selected = focusTrack === tab.key
                return (
                  <button
                    key={String(tab.key)}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFocusTrack(tab.key)}
                    style={{
                      position: 'relative',
                      border: 0,
                      background: 'transparent',
                      cursor: 'pointer',
                      borderRadius: 999,
                      padding: '7px 15px',
                      fontFamily: 'inherit',
                      fontSize: 14,
                      lineHeight: 1.3,
                      fontWeight: 600,
                      color: selected ? '#FFFFFF' : green,
                    }}
                  >
                    {selected && (
                      <motion.span
                        layoutId="company-track-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 999,
                          background: green,
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <div className="zrl" style={{ display: 'grid', marginTop: 'clamp(28px, 2.8cqw, 40px)', alignItems: 'stretch' }}>
          {offers.map((offer, idx) => {
            const isRight = idx === 1
            const dimmed = focusTrack !== 'all' && focusTrack !== idx
            const highlighted = focusTrack === idx
            return (
              <Reveal key={offer.title} delay={idx * 0.06} style={{ display: 'flex' }}>
                <SpotlightCard
                  className="fare-card"
                  spotlightColor={idx === 0 ? 'rgba(230,194,88,0.16)' : 'rgba(27,118,107,0.14)'}
                  style={{
                    flex: 1,
                    background: '#FFFFFF',
                    color: green,
                    borderRadius: 8,
                    border: highlighted
                      ? `1.5px solid ${idx === 0 ? gold : '#1B766B'}`
                      : '1px solid rgba(10,61,55,0.1)',
                    borderTop: idx === 0 ? '3px solid #E6C258' : '3px solid #1B766B',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    opacity: dimmed ? 0.58 : 1,
                    transition: 'opacity 0.28s ease, border-color 0.28s ease',
                  }}
                >
                  <div style={{ padding: 'clamp(22px, 2.8cqw, 34px) clamp(20px, 2.8cqw, 34px)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <CompanyOfferIconChip index={idx} />
                        <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.35, fontWeight: 600, color: idx === 0 ? darkGold : green }}>
                          {offer.label}
                        </p>
                      </div>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          fontVariantNumeric: 'tabular-nums',
                          color: idx === 0 ? darkGold : green,
                          opacity: 0.72,
                        }}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <CompanyOfferIllustration index={idx} />

                    <h3 style={h3}>{offer.title}</h3>
                    <p style={{ ...body, margin: '8px 0 0', color: offer.textColor }}>{offer.text}</p>

                    <ul style={{ margin: '20px 0 0', padding: 0 }}>
                      {offer.links.map((link) => (
                        <li key={link.label} style={{ listStyle: 'none', borderTop: '1px solid rgba(10,61,55,0.12)', padding: '14px 0' }}>
                          <SmartLink
                            href={link.href}
                            className="co-link"
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 14,
                              color: green,
                              textDecoration: 'none',
                            }}
                          >
                            <span style={{ display: 'flex', alignItems: 'flex-start', gap: 12, minWidth: 0 }}>
                              <CompanyLinkBadge label={link.label} />
                              <span style={{ minWidth: 0 }}>
                                <strong
                                  className="co-link-title"
                                  style={{
                                    display: 'block',
                                    fontSize: 18.5,
                                    lineHeight: 1.28,
                                    fontWeight: 600,
                                    letterSpacing: tight,
                                    color: green,
                                  }}
                                >
                                  {link.label}
                                </strong>
                                <span style={{ display: 'block', marginTop: 3, fontSize: 15.5, lineHeight: 1.4, color: offer.textColor }}>
                                  {link.text}
                                </span>
                              </span>
                            </span>
                            <ArrowIcon size={16} />
                          </SmartLink>
                        </li>
                      ))}
                    </ul>

                    {isRight && offer.points.length > 0 && (
                      <ul style={{ margin: '6px 0 0', padding: '12px 0 0', borderTop: '1px solid rgba(10,61,55,0.12)', display: 'grid', gap: 10 }}>
                        {offer.points.map((point, pIdx) => {
                          const active = activePoint === pIdx
                          return (
                            <li
                              key={point}
                              onMouseEnter={() => setActivePoint(pIdx)}
                              style={{
                                listStyle: 'none',
                                padding: '6px 0',
                                fontSize: 16,
                                lineHeight: 1.4,
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 10,
                                color: active ? green : offer.textColor,
                                transition: 'color 0.25s ease',
                              }}
                            >
                              <CheckCircle
                                aria-hidden="true"
                                size={18}
                                weight="duotone"
                                style={{ color: active ? darkGold : '#1B766B', flex: 'none' }}
                              />
                              <span>{point}</span>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div
            style={{
              marginTop: 28,
              paddingTop: 22,
              borderTop: '1px solid rgba(10,61,55,0.1)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px 28px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p style={{ margin: 0, fontSize: 'clamp(22px, 2cqw, 28px)', lineHeight: 1.22, fontWeight: 600, letterSpacing: tight, color: green }}>
              {closing.text}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px', alignItems: 'center' }}>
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
