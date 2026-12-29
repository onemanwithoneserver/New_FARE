import art from '../assets/residential.svg'
import { darkGold, green, h2, h3, h3Small, lead, sectionStyle, wrap } from '../shared/theme'
import { LineList } from '../shared/ui'
import { residential, segments, subtitle, title } from './data'

export default function SegmentsDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <p style={lead}>{subtitle}</p>
        <div style={{ marginTop: 'clamp(26px, 2.8cqw, 40px)', background: '#F5F1E6', borderRadius: 16, padding: 'clamp(24px, 3cqw, 44px) clamp(20px, 3.4cqw, 50px)' }}>
          <div className="zr" style={{ display: 'grid', alignItems: 'center' }}>
            <div>
              <h3 style={h3}>{residential.title}</h3>
              <div className="zart" style={{ marginTop: 18, borderRadius: 12, overflow: 'hidden' }}>
                <img src={art} alt="" width={600} height={186} />
              </div>
            </div>
            <div className="z3l" style={{ display: 'grid' }}>
              {residential.groups.map((group) => (
                <div key={group.label}>
                  <p style={{ margin: '0 0 8px', fontSize: 17, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{group.label}</p>
                  <LineList items={group.items} />
                </div>
              ))}
            </div>
          </div>
          <div className="z3o z3m" style={{ display: 'grid', marginTop: 'clamp(28px, 3cqw, 42px)', paddingTop: 'clamp(26px, 2.6cqw, 36px)', borderTop: `2px solid ${green}` }}>
            {segments.map((segment) => (
              <div key={segment.title}>
                <h3 style={h3Small}>{segment.title}</h3>
                <div style={{ marginTop: 14 }}>
                  <LineList items={segment.items} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
