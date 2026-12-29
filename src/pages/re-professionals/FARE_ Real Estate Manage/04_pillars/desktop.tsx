import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { PillarIconChip, PillarIllustration, PillarsHeaderBridge, type PillarKind } from '../../../../shared/PillarIllustrations'
import { body, green, grey, h2, h3, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { LineList } from '../../../../shared/ui'
import { banner, note, pillars, title } from './data'

export default function PillarsDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{title}</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <div
            style={{
              marginTop: 'clamp(28px, 2.8cqw, 42px)',
              background: 'linear-gradient(90deg, #F5E8BD 0%, #FBF3D9 50%, #F5E8BD 100%)',
              color: green,
              borderRadius: '8px 8px 0 0',
              border: '1px solid rgba(150,110,27,0.16)',
              padding: '18px 22px',
              textAlign: 'center',
              fontSize: 'clamp(21px, 1.85cqw, 26px)',
              lineHeight: 1.22,
              fontWeight: 600,
              letterSpacing: tight,
              textWrap: 'balance',
            }}
          >
            <PillarsHeaderBridge />
            {banner}
          </div>
          <ul className="zp3" style={{ margin: '10px 0 0', padding: 0, display: 'grid' }}>
            {pillars.map((pillar, i) => (
              <li
                key={pillar.title}
                style={{
                  listStyle: 'none',
                  display: 'flex',
                }}
              >
                <SpotlightCard
                  className="zpl"
                  spotlightColor={i === 1 ? 'rgba(27, 118, 107, 0.14)' : 'rgba(230, 194, 88, 0.18)'}
                  style={{
                    flex: 1,
                    background: pillar.background,
                    borderRadius: '0 0 8px 8px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ padding: '22px 24px 24px', flex: 1 }}>
                    <PillarIllustration index={i as PillarKind} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <PillarIconChip index={i as PillarKind} />
                      <h3 style={h3}>{pillar.title}</h3>
                    </div>
                    <p style={{ margin: '8px 0 0', color: pillar.taglineColor, fontSize: 18.5, lineHeight: 1.38, fontWeight: 600 }}>{pillar.tagline}</p>
                    <p style={{ ...body, margin: '10px 0 0', color: pillar.textColor }}>{pillar.description}</p>
                    <div style={{ marginTop: 20 }}>
                      <LineList className="z2" items={pillar.items} alpha={pillar.itemAlpha} />
                    </div>
                  </div>
                  <div
                    style={{
                      margin: '0 24px',
                      borderRadius: '8px 8px 0 0',
                      overflow: 'hidden',
                      background: '#FFFFFF',
                      border: '1px solid rgba(10,61,55,0.09)',
                      borderBottom: 0,
                      boxShadow: '0 8px 20px -16px rgba(6,38,34,0.14)',
                    }}
                  >
                    <div style={{ padding: pillar.samplePadding }}>{pillar.sample}</div>
                  </div>
                </SpotlightCard>
              </li>
            ))}
          </ul>
          <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{note}</p>
        </Reveal>
      </div>
    </section>
  )
}
