import { Reveal } from '../../../../shared/motion'
import { green, grey, tight, wrap } from '../../../../shared/theme'
import { engageContent } from './data'

export default function HireAssociatesEngageDesktop() {
  return (
    <section id="engage" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) 0' }}>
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
            {engageContent.titleLine1}
            <span style={{ display: 'block' }}>{engageContent.titleLine2}</span>
          </h2>
          <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{engageContent.subtitle}</p>

          <div className="pwy" style={{ margin: 'clamp(26px, 2.8cqw, 40px) 0 0', display: 'grid' }}>
            {engageContent.columns.map((col) => (
              <div key={col.title} style={{ borderTop: `4px solid ${col.borderColor}`, paddingTop: 18 }}>
                <h3 style={{ margin: 0, color: green, fontSize: 27, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                  {col.title}
                </h3>
                <ul style={{ margin: '14px 0 0', padding: 0 }}>
                  {col.items.map((item) => (
                    <li key={item.title} style={{ listStyle: 'none', borderTop: '1px solid rgba(10, 61, 55, 0.09)', padding: '13px 0 14px' }}>
                      <h4 style={{ margin: 0, fontSize: 20, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: green }}>{item.title}</h4>
                      <p style={{ margin: '3px 0 0', fontSize: 17, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
