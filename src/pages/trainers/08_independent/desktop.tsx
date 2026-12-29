import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { darkGold, green, sectionStyle, tight, wrap } from '../../../shared/theme'
import { independentCards, independentHeading, type IndependenceCard } from './data'

function IndependenceGraphic({ id }: { id: IndependenceCard['id'] }) {
  if (id === 'independent') {
    return (
      <svg viewBox="0 0 190 130" aria-hidden="true" style={{ display: 'block', width: '100%', height: 'auto' }}>
        <circle cx="95" cy="65" r="46" fill="#F4F0E5" />
        <circle cx="95" cy="65" r="46" fill="none" stroke="#C9A94A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(95 52) scale(1.25)">
          <circle r="9" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-17 33c0-13 7-20 17-20s17 7 17 20" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 190 130" aria-hidden="true" style={{ display: 'block', width: '100%', height: 'auto' }}>
      <circle cx="70" cy="65" r="42" fill="#F4F0E5" />
      <circle cx="122" cy="65" r="42" fill="#F4F0E5" />
      <circle cx="70" cy="65" r="42" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="122" cy="65" r="42" fill="none" stroke="#C9A94A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(56 54) scale(0.85)">
        <circle r="9" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-17 33c0-13 7-20 17-20s17 7 17 20" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M96 58v14M89 65h14" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="137" y="70" textAnchor="middle" fontFamily="Figtree, sans-serif" fontSize="14" fontWeight="600" fill="#966E1B">
        FARE
      </text>
    </svg>
  )
}

export default function TrainersIndependentDesktop() {
  return (
    <section className="tq" style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 64px', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 26 }}>
            <div style={{ flex: '1 1 460px', maxWidth: 820 }}>
              <h2
                style={{
                  margin: 0,
                  color: green,
                  fontWeight: 600,
                  letterSpacing: tight,
                  fontSize: 'clamp(28px, 2.9cqw, 42px)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                {independentHeading}
              </h2>
            </div>
          </div>

          <div className="mods">
            {independentCards.map((card) => (
              <article
                key={card.id}
                className="mod"
                style={{
                  background: '#FFFFFF',
                  borderRadius: 8,
                  boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                  boxSizing: 'border-box',
                  padding: 26,
                }}
              >
                <div className="modpic">
                  <IndependenceGraphic id={card.id} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 12px', fontWeight: 600, letterSpacing: tight, fontSize: 27, lineHeight: 1.28, color: green }}>
                    {card.title}
                  </h3>
                  <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 9 }}>
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        style={{
                          listStyle: 'none',
                          display: 'flex',
                          gap: 9,
                          alignItems: 'flex-start',
                          fontSize: 17,
                          lineHeight: 1.45,
                          fontWeight: 600,
                          color: green,
                        }}
                      >
                        <span style={{ paddingTop: 2 }}>
                          <Check aria-hidden="true" size={19} weight="bold" style={{ color: darkGold, display: 'block' }} />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <p style={{ margin: '16px 0 0', fontSize: 16.5, lineHeight: 1.45, fontWeight: 600, color: darkGold }}>{card.footer}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
