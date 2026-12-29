import { body, darkGold, gold, green, h2, h3, h3Small, lead, ring, sectionStyle, textLink, tight, wrap } from '../shared/theme'
import { Button, LineList } from '../shared/ui'
import { eyebrow, intro, journey, journeyTitle, models, modelsTitle, path, powers, powerTitle, talk, title } from './data'

const block = { marginTop: 'clamp(36px, 3.8cqw, 54px)' }

export default function TrainersDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <div style={{ background: '#F0F5F2', borderRadius: 16, padding: 'clamp(30px, 4cqw, 60px) clamp(20px, 4cqw, 60px)', boxShadow: ring(0.12) }}>
          <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 18, lineHeight: 1.35, fontWeight: 600 }}>{eyebrow}</p>
          <div className="ztr" style={{ display: 'grid', alignItems: 'end' }}>
            <div>
              <h2 style={h2}>{title}</h2>
              <p style={lead}>{intro}</p>
            </div>
            <div className="ztb">
              <Button href={path.href}>{path.label}</Button>
            </div>
          </div>
          <div style={{ marginTop: 'clamp(28px, 3cqw, 44px)', background: '#F3E3B0', color: green, borderRadius: '12px 12px 0 0', padding: '15px 18px', textAlign: 'center', fontSize: 22, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight }}>
            {journeyTitle}
          </div>
          <ol className="zfl" style={{ margin: 0, padding: 0, display: 'grid' }}>
            {journey.map(({ label, background, color }) => (
              <li key={label} style={{ listStyle: 'none', background, color, padding: '22px 12px', textAlign: 'center', fontSize: 18, lineHeight: 1.3, fontWeight: 600 }}>
                {label}
              </li>
            ))}
          </ol>
          <div style={block}>
            <h3 style={h3}>{powerTitle}</h3>
            <ul className="z3o" style={{ margin: '20px 0 0', padding: 0, display: 'grid' }}>
              {powers.map((power) => (
                <li key={power.title} style={{ listStyle: 'none', borderTop: `2px solid ${gold}`, paddingTop: 16 }}>
                  <h3 style={h3Small}>{power.title}</h3>
                  <p style={{ ...body, margin: '7px 0 0' }}>{power.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div style={block}>
            <h3 style={h3}>{modelsTitle}</h3>
            <div className="zmd" style={{ display: 'grid', marginTop: 20 }}>
              {models.map((model) => (
                <div key={model.title} style={{ background: model.background, color: green, borderRadius: 14, padding: '26px 28px 28px', boxShadow: ring(0.09) }}>
                  <h3 style={{ ...h3Small, fontSize: 27 }}>{model.title}</h3>
                  <div style={{ margin: '14px 0 0' }}>
                    <LineList className="z2" items={model.points} alpha={0.28} fontSize={18} />
                  </div>
                  <p style={{ margin: '14px 0 0', fontSize: 18, lineHeight: 1.4, fontWeight: 600 }}>{model.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: '4px 26px', alignItems: 'center' }}>
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.45, fontWeight: 600, color: green }}>{talk.text}</p>
          <a href={talk.href} target="_blank" rel="noopener" style={textLink(darkGold, 19)}>
            {talk.label}
          </a>
        </div>
      </div>
    </section>
  )
}
