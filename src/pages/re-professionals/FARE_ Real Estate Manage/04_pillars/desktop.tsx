import { Award, BookOpen, Wrench } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { body, darkGold, green, grey, h2, h3, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { IconBadge, LineList } from '../../../../shared/ui'
import { banner, note, pillars, title } from './data'

const pillarIcons = [Award, Wrench, BookOpen]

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
              background: '#F4E6B8',
              color: green,
              borderRadius: '16px 16px 0 0',
              padding: '18px 22px',
              textAlign: 'center',
              fontSize: 'clamp(21px, 1.85cqw, 26px)',
              lineHeight: 1.22,
              fontWeight: 600,
              letterSpacing: tight,
              textWrap: 'balance',
              boxShadow: 'inset 0 0 0 1px rgba(138,102,32,0.16)',
            }}
          >
            {banner}
          </div>
          <ul className="zp3" style={{ margin: '10px 0 0', padding: 0, display: 'grid' }}>
            {pillars.map((pillar, i) => {
              const PillarIcon = pillarIcons[i] ?? Award
              return (
                <li
                  key={pillar.title}
                  className="zpl"
                  style={{
                    listStyle: 'none',
                    background: pillar.background,
                    borderRadius: '0 0 16px 16px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: pillar.border,
                  }}
                >
                  <div style={{ padding: '26px 26px 24px', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                      <IconBadge
                        size={40}
                        radius={11}
                        background="#FFFFFF"
                        color={i === 1 ? green : darkGold}
                        borderColor="rgba(11,59,54,0.1)"
                      >
                        <PillarIcon size={19} strokeWidth={1.9} />
                      </IconBadge>
                      <h3 style={h3}>{pillar.title}</h3>
                    </div>
                    <p style={{ margin: '4px 0 0', color: pillar.taglineColor, fontSize: 18.5, lineHeight: 1.38, fontWeight: 600 }}>{pillar.tagline}</p>
                    <p style={{ ...body, margin: '10px 0 0', color: pillar.textColor }}>{pillar.description}</p>
                    <div style={{ marginTop: 20 }}>
                      <LineList className="z2" items={pillar.items} alpha={pillar.itemAlpha} />
                    </div>
                  </div>
                  <div
                    style={{
                      margin: '0 24px',
                      borderRadius: '14px 14px 0 0',
                      overflow: 'hidden',
                      background: '#FFFFFF',
                      boxShadow: '0 0 0 1px rgba(11,59,54,0.09)',
                    }}
                  >
                    <div style={{ padding: pillar.samplePadding }}>{pillar.sample}</div>
                  </div>
                </li>
              )
            })}
          </ul>
          <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{note}</p>
        </Reveal>
      </div>
    </section>
  )
}
