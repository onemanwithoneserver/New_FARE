import { body, darkGold, green, h2, h3Small, lead, sectionStyle, textLink, wrap } from '../shared/theme'
import { help, intro, paths, title } from './data'

export default function JourneyDesktop() {
  return (
    <section id="start" style={{ ...sectionStyle, paddingBottom: 'clamp(56px, 5.6cqw, 80px)' }}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <p style={lead}>{intro}</p>
        <ul className="zs3" style={{ margin: 'clamp(26px, 2.8cqw, 38px) 0 0', padding: 0, display: 'grid' }}>
          {paths.map((path) => (
            <li
              key={path.title}
              style={{ listStyle: 'none', background: path.background, borderRadius: 16, padding: '28px 24px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 30, boxShadow: path.border }}
            >
              <div>
                <h3 style={{ ...h3Small, fontSize: 27 }}>{path.title}</h3>
                <p style={{ ...body, margin: '9px 0 0', color: path.textColor }}>{path.text}</p>
              </div>
              <a
                href={path.action.href}
                style={{ display: 'block', textAlign: 'center', textDecoration: 'none', borderRadius: 10, background: green, color: '#FFFFFF', fontSize: 17, lineHeight: '24px', fontWeight: 600, padding: '13px 12px' }}
              >
                {path.action.label}
              </a>
            </li>
          ))}
        </ul>
        <p style={{ margin: '22px 0 0', fontSize: 19, lineHeight: 1.5, fontWeight: 600, color: green }}>
          {help.text}
          <a href={help.href} target="_blank" rel="noopener" style={textLink(darkGold, 19)}>
            {help.label}
          </a>
        </p>
      </div>
    </section>
  )
}
