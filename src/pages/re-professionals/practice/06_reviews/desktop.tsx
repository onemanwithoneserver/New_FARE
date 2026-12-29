import { Headphones } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, h2, lead, sectionStyle, wrap } from '../../../../shared/theme'
import { IconBadge, LineList } from '../../../../shared/ui'
import { reviews } from './data'

export default function PracticeReviewsDesktop() {
  return (
    <section id="reviews" style={{ ...sectionStyle, scrollMarginTop: 12 }}>
      <div style={wrap}>
        <Reveal>
          <div className="pm2" style={{ display: 'grid', alignItems: 'center' }}>
            <div>
              <h2 style={h2}>{reviews.title}</h2>
              <p style={lead}>{reviews.intro}</p>
              <div style={{ marginTop: 22 }}>
                <LineList items={reviews.formats} alpha={0.2} fontSize={18} />
              </div>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 8,
                boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                padding: 'clamp(22px, 2.4cqw, 34px)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <IconBadge size={36} radius={8} background="#FBF3DB" color={darkGold}>
                  <Headphones size={18} weight="duotone" />
                </IconBadge>
                <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{reviews.cardEyebrow}</p>
              </div>
              <div style={{ display: 'grid', gap: 13, fontSize: 18, lineHeight: 1.55, color: green }}>
                {reviews.transcript.map((line) => (
                  <p key={line.highlight} style={{ margin: 0 }}>
                    {line.before}
                    <span
                      style={{
                        background: line.tone === 'good' ? '#D3E6E1' : '#F3E3B0',
                        borderRadius: 4,
                        padding: '2px 6px',
                      }}
                    >
                      {line.highlight}
                    </span>
                    {line.after}
                  </p>
                ))}
              </div>
              <div
                style={{
                  marginTop: 20,
                  background: '#FBF3DB',
                  borderRadius: 8,
                  padding: '16px 20px 10px',
                  boxShadow: '0 6px 16px -10px rgba(150,110,27,0.18)',
                }}
              >
                <strong style={{ display: 'block', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, marginBottom: 6, color: green }}>
                  {reviews.reviewer}
                </strong>
                {reviews.breakdown.map(([label, text]) => (
                  <p
                    key={label}
                    style={{
                      margin: 0,
                      padding: '8px 0',
                      borderTop: '1px solid rgba(11,59,54,0.2)',
                      display: 'grid',
                      gridTemplateColumns: '76px minmax(0, 1fr)',
                      fontSize: 17.5,
                      lineHeight: 1.4,
                      color: green,
                    }}
                  >
                    <span style={{ fontWeight: 600, color: darkGold }}>{label}</span>
                    <span>{text}</span>
                  </p>
                ))}
              </div>
              <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{reviews.caption}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
