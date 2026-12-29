import { green, h2, h3, ring, sectionStyle, textLink, wrap } from '../shared/theme'
import { roles, title } from './data'

export default function RolesDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <div className="zrl" style={{ display: 'grid', marginTop: 'clamp(26px, 2.8cqw, 40px)' }}>
          {roles.map((role) => (
            <div
              key={role.title}
              style={{ background: role.background, borderRadius: 16, padding: 'clamp(26px, 3cqw, 44px) clamp(20px, 3cqw, 44px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: ring(0.09) }}
            >
              <div>
                <h3 style={h3}>{role.title}</h3>
                <p style={{ margin: '6px 0 0', fontSize: 19, lineHeight: 1.55, color: role.introColor, textWrap: 'pretty' }}>{role.intro}</p>
                <p style={{ margin: '22px 0 0', fontSize: 17, lineHeight: 1.35, fontWeight: 600, color: role.listLabelColor }}>{role.listLabel}</p>
                <p style={{ margin: '5px 0 0', fontSize: 19, lineHeight: 1.5, fontWeight: 600, color: green, textWrap: 'pretty' }}>{role.list}</p>
              </div>
              <div>
                <ol className="zso" style={{ margin: '26px 0 0', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6, alignItems: 'end', borderBottom: `5px solid ${green}` }}>
                  {role.steps.map(([label, background, color], i) => (
                    <li
                      key={label}
                      className="zst"
                      style={{ listStyle: 'none', boxSizing: 'border-box', background, color, borderRadius: '9px 9px 0 0', padding: '13px 10px', minHeight: 80 + i * 40, fontSize: 'clamp(14.5px, 1.15cqw, 16.5px)', lineHeight: 1.25, fontWeight: 600 }}
                    >
                      {label}
                    </li>
                  ))}
                </ol>
                <p style={{ margin: '20px 0 4px', fontSize: 20, lineHeight: 1.4, fontWeight: 600, color: green }}>{role.promise}</p>
                <a href={role.link.href} style={textLink(role.link.color)}>
                  {role.link.label}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
