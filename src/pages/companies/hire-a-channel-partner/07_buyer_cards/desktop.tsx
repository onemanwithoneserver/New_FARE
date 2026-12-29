import { Award } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { gold, green, tight, wrap } from '../../../../shared/theme'
import { ProjectBuildingArt } from '../05_project_course/desktop'
import { buyerCardsContent } from './data'

export default function HireChannelPartnerBuyerCardsDesktop() {
  return (
    <section
      style={{
        background: green,
        marginTop: 'clamp(50px, 4.9cqw, 72px)',
        padding: 'clamp(48px, 4.7cqw, 68px) clamp(20px, 3.4cqw, 48px)',
      }}
    >
      <Reveal>
        <div className="ccr" style={{ ...wrap, display: 'grid', alignItems: 'center' }}>
          <div>
            <p style={{ margin: '0 0 12px', color: gold, fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>{buyerCardsContent.eyebrow}</p>
            <h2
              style={{
                margin: 0,
                color: '#FFFFFF',
                fontWeight: 600,
                letterSpacing: tight,
                fontSize: 'clamp(28px, 2.9cqw, 42px)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              {buyerCardsContent.titleLead}
              <span style={{ color: gold, display: 'block' }}>{buyerCardsContent.titleAccent}</span>
            </h2>
            <p style={{ margin: '14px 0 0', fontSize: 20, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>{buyerCardsContent.intro}</p>
            <div style={{ marginTop: 24, maxWidth: 470 }}>
              <ul style={{ margin: 0, padding: 0 }}>
                {buyerCardsContent.bullets.map((b) => (
                  <li
                    key={b}
                    style={{
                      listStyle: 'none',
                      borderTop: '1px solid rgba(255, 255, 255, 0.24)',
                      padding: '8px 0',
                      fontSize: 18,
                      lineHeight: 1.35,
                      fontWeight: 600,
                      color: '#FFFFFF',
                    }}
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure style={{ margin: 0 }}>
            <div className="kcs" style={{ display: 'grid' }}>
              {buyerCardsContent.cards.map((card) => (
                <div
                  key={card.id}
                  className={card.className}
                  style={{
                    background: card.bg,
                    color: green,
                    borderRadius: 16,
                    overflow: 'hidden',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {card.hasArt && (
                    <div className="zart" style={{ background: '#F5F1E6', boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)' }}>
                      <ProjectBuildingArt />
                    </div>
                  )}
                  <div style={{ padding: '22px 24px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex' }}>
                      <span
                        style={{
                          border: '1.5px dashed rgba(11, 59, 54, 0.5)',
                          borderRadius: 8,
                          padding: '9px 13px',
                          fontSize: 15,
                          lineHeight: 1.25,
                          fontWeight: 600,
                          color: green,
                        }}
                      >
                        {card.logoLabel}
                      </span>
                    </div>
                    <p style={{ margin: '18px 0 0', fontSize: 29, lineHeight: 1.12, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                      {card.headline}
                    </p>
                    <p style={{ margin: '9px 0 20px', fontSize: 18, lineHeight: 1.42, color: card.bodyColor, textWrap: 'pretty' }}>{card.body}</p>
                    <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(11, 59, 54, 0.24)', paddingTop: 14 }}>
                      <p style={{ margin: 0, fontSize: 20, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight }}>{card.name}</p>
                      <p
                        style={{
                          margin: '4px 0 0',
                          display: 'flex',
                          gap: 7,
                          alignItems: 'center',
                          fontSize: 16,
                          lineHeight: 1.35,
                          fontWeight: 600,
                          color: card.badgeColor,
                        }}
                      >
                        <Award aria-hidden="true" size={20} strokeWidth={2} style={{ flex: 'none' }} />
                        <span>{card.badge}</span>
                      </p>
                    </div>
                    <p
                      style={{
                        margin: '16px 0 0',
                        background: green,
                        color: '#FFFFFF',
                        borderRadius: 10,
                        padding: '12px 14px',
                        textAlign: 'center',
                        fontSize: 17,
                        lineHeight: 1.35,
                        fontWeight: 600,
                      }}
                    >
                      {card.cta}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <figcaption style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: '#C9D6D2' }}>{buyerCardsContent.caption}</figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  )
}
