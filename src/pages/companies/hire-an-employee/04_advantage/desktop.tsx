import { Reveal } from '../../../../shared/motion'
import { darkGold, green, sectionStyle, tight, wrap } from '../../../../shared/theme'
import knowImg from '../../../../assets/images/hire-an-employee/v3-know2.jpg'
import qaImg from '../../../../assets/images/hire-an-employee/v2-qa-m.jpg'
import seeImg from '../../../../assets/images/hire-an-employee/v3-see.jpg'
import { advantageCards, advantageHeader, type AdvantageCard } from './data'

const cardImages: Record<AdvantageCard['id'], string> = {
  discover: seeImg,
  know: knowImg,
  shortlist: qaImg,
}

export default function HireEmployeeAdvantageDesktop() {
  return (
    <section style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <div style={wrap}>
        <Reveal>
          <p style={{ margin: '0 0 8px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{advantageHeader.eyebrow}</p>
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
                {advantageHeader.title}
              </h2>
            </div>
          </div>

          <ul className="a3g" style={{ margin: 0, padding: 0, display: 'grid', gap: 18 }}>
            {advantageCards.map((card) => (
              <li
                key={card.id}
                className="a3"
                style={{
                  listStyle: 'none',
                  background: card.background,
                  borderRadius: 8,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                                  }}
              >
                <div style={{ padding: '28px 26px 26px', flex: 1 }}>
                  <h3 style={{ margin: 0, color: green, fontSize: 29, lineHeight: 1.18, fontWeight: 600, letterSpacing: tight }}>{card.title}</h3>
                  <p style={{ margin: '12px 0 0', fontSize: 18, lineHeight: 1.55, color: card.bodyColor, textWrap: 'pretty' }}>{card.body}</p>
                </div>
                <div
                  style={{
                    margin: '0 26px',
                    borderRadius: '8px 8px 0 0',
                    overflow: 'hidden',
                    background: '#FFFFFF',
                    border: '1px solid rgba(10,61,55,0.09)',
                    borderBottom: 0,
                  }}
                >
                  <img
                    alt={card.imageAlt}
                    src={cardImages[card.id]}
                    loading="eager"
                    decoding="async"
                    style={{
                      display: 'block',
                      width: '100%',
                      height: 'auto',
                      aspectRatio: '716 / 850',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
