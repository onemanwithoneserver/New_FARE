import { body, darkGold, green, h2, h3, lead, line, ring, sectionStyle, textLink, tight, wrap } from '../shared/theme'
import { Button } from '../shared/ui'
import { closing, eyebrow, intro, offers, title } from './data'

export default function CompaniesDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>{eyebrow}</p>
        <h2 style={h2}>{title}</h2>
        <p style={lead}>{intro}</p>
        <div className="zrl" style={{ display: 'grid', marginTop: 'clamp(26px, 2.8cqw, 40px)' }}>
          {offers.map((offer) => (
            <div key={offer.title} style={{ background: offer.background, color: green, borderRadius: 16, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: ring(0.09) }}>
              <div style={{ padding: 'clamp(26px, 3cqw, 44px) clamp(20px, 3cqw, 44px)', flex: 1 }}>
                <p style={{ margin: '0 0 8px', fontSize: 17, lineHeight: 1.35, fontWeight: 600 }}>{offer.label}</p>
                <h3 style={h3}>{offer.title}</h3>
                <p style={{ ...body, margin: '10px 0 0', color: offer.textColor }}>{offer.text}</p>
                <ul style={{ margin: '20px 0 0', padding: 0 }}>
                  {offer.links.map((link) => (
                    <li key={link.label} style={{ listStyle: 'none', borderTop: line(0.3), padding: '12px 0' }}>
                      <a href={link.href} style={{ display: 'block', color: green, textDecoration: 'none' }}>
                        <span style={{ display: 'block', fontSize: 22, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, textDecoration: 'underline', textDecorationThickness: 2, textUnderlineOffset: 5 }}>
                          {link.label}
                        </span>
                        <span style={{ display: 'block', marginTop: 5, fontSize: 18, lineHeight: 1.4 }}>{link.text}</span>
                      </a>
                    </li>
                  ))}
                  {offer.points.map((point) => (
                    <li key={point} style={{ listStyle: 'none', borderTop: line(0.3), padding: '11px 0', fontSize: 19, lineHeight: 1.4, fontWeight: 600 }}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: '14px 30px', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ margin: 0, fontSize: 'clamp(23px, 2.02cqw, 29px)', lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, color: green }}>{closing.text}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 26px', alignItems: 'center' }}>
            <Button href={closing.call.href} external>
              {closing.call.label}
            </Button>
            <a href={closing.path.href} style={textLink(green)}>
              {closing.path.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
