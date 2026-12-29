import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { green, grey, tight, wrap } from '../../../../shared/theme'
import { profilesContent } from './data'

export default function HireAssociatesProfilesDesktop() {
  return (
    <section id="profiles" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <Reveal>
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
            {profilesContent.title}
          </h2>
          <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{profilesContent.subtitle}</p>

          <ul className="pbk" style={{ margin: 'clamp(26px, 2.8cqw, 40px) 0 0', padding: 0, display: 'grid' }}>
            {profilesContent.cards.map((card) => (
              <li
                key={card.title}
                style={{
                  listStyle: 'none',
                  background: card.bg,
                  borderRadius: 8,
                  padding: 'clamp(24px, 2.6cqw, 38px)',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                }}
              >
                <h3 style={{ margin: 0, color: green, fontSize: 29, lineHeight: 1.18, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                  {card.title}
                </h3>
                <p style={{ margin: '6px 0 0', fontSize: 20, lineHeight: 1.55, color: card.mutedColor, textWrap: 'pretty' }}>{card.subtitle}</p>

                <div className="pf2" style={{ display: 'grid', marginBottom: 24 }}>
                  <div>
                    <p style={{ margin: '22px 0 6px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: card.mutedColor }}>
                      {profilesContent.bringLabel}
                    </p>
                    <ul style={{ margin: 0, padding: 0 }}>
                      {card.bring.map((item) => (
                        <li
                          key={item}
                          style={{
                            listStyle: 'none',
                            borderTop: '1px solid rgba(10, 61, 55, 0.09)',
                            padding: '8px 0',
                            fontSize: 18,
                            lineHeight: 1.35,
                            fontWeight: 600,
                            color: green,
                          }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p style={{ margin: '22px 0 6px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: card.mutedColor }}>
                      {profilesContent.gainLabel}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        borderTop: '1px solid rgba(10, 61, 55, 0.09)',
                        paddingTop: 9,
                        display: 'flex',
                        gap: 9,
                        fontSize: 20,
                        lineHeight: 1.28,
                        fontWeight: 600,
                        letterSpacing: tight,
                        color: green,
                      }}
                    >
                      <Check aria-hidden="true" size={22} weight="bold" style={{ flex: 'none', marginTop: 2 }} />
                      <span>{card.gain}</span>
                    </p>
                  </div>
                </div>

                <p style={{ margin: 'auto 0 0', fontSize: 17, lineHeight: 1.4, color: card.mutedColor }}>
                  {profilesContent.trainedPrefix}
                  <strong style={{ fontWeight: 600, color: green }}>{card.trainedIn}</strong>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
