import { body, green, grey, h2, h3, sectionStyle, tight, wrap } from '../shared/theme'
import { LineList } from '../shared/ui'
import { banner, note, pillars, title } from './data'

export default function PillarsDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <div
          style={{
            marginTop: 'clamp(26px, 2.8cqw, 40px)',
            background: '#F3E3B0',
            color: green,
            borderRadius: '14px 14px 0 0',
            padding: '17px 20px',
            textAlign: 'center',
            fontSize: 'clamp(22px, 1.9cqw, 27px)',
            lineHeight: 1.2,
            fontWeight: 600,
            letterSpacing: tight,
            textWrap: 'balance',
          }}
        >
          {banner}
        </div>
        <ul className="zp3" style={{ margin: 0, padding: 0, display: 'grid' }}>
          {pillars.map((pillar) => (
            <li
              key={pillar.title}
              className="zpl"
              style={{ listStyle: 'none', background: pillar.background, borderRadius: '0 0 14px 14px', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: pillar.border }}
            >
              <div style={{ padding: '26px 26px 24px', flex: 1 }}>
                <h3 style={h3}>{pillar.title}</h3>
                <p style={{ margin: '4px 0 0', color: pillar.taglineColor, fontSize: 19, lineHeight: 1.35, fontWeight: 600 }}>{pillar.tagline}</p>
                <p style={{ ...body, margin: '10px 0 0', color: pillar.textColor }}>{pillar.description}</p>
                <div style={{ marginTop: 18 }}>
                  <LineList className="z2" items={pillar.items} alpha={pillar.itemAlpha} />
                </div>
              </div>
              <div style={{ margin: '0 26px', borderRadius: '12px 12px 0 0', overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 0 0 1px rgba(11,59,54,.1)' }}>
                <div style={{ padding: pillar.samplePadding }}>{pillar.sample}</div>
              </div>
            </li>
          ))}
        </ul>
        <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{note}</p>
      </div>
    </section>
  )
}
