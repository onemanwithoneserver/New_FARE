import type { CSSProperties } from 'react'
import logo from '../assets/fare-logo-white.png'
import { gold } from '../shared/theme'
import { Icon } from '../shared/ui'
import { contact, legal, linkGroups, socials, tagline } from './data'

const title: CSSProperties = { margin: '0 0 8px', color: gold, fontSize: 16, lineHeight: 1.4, fontWeight: 600 }
const link: CSSProperties = { color: '#EAE3CE', textDecoration: 'none', display: 'inline-block', padding: '5px 0' }
const social: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 9,
  minHeight: 44,
  boxSizing: 'border-box',
  borderRadius: 999,
  padding: '8px 17px',
  border: '1px solid rgba(255,255,255,.28)',
  color: '#FFFFFF',
  textDecoration: 'none',
  fontWeight: 600,
}

export default function FooterDesktop() {
  return (
    <footer className="ftq" style={{ background: '#072A26', color: '#AEC5C3', fontSize: 16, lineHeight: 1.55 }}>
      <div style={{ maxWidth: 1296, margin: '0 auto', padding: '40px clamp(20px, 3.4cqw, 48px) 0', boxSizing: 'content-box' }}>
        <div className="ftg">
          <div className="ftb">
            <img src={logo} alt="FARE, Finishing Academy for Real Estate" style={{ width: 128, height: 'auto', display: 'block' }} />
            <p style={{ margin: '14px 0 16px', maxWidth: 300 }}>{tagline}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {socials.map(({ label, href, icon }) => (
                <a key={label} className="flk" href={href} target="_blank" rel="noopener" style={social}>
                  <Icon size={20} strokeWidth={2}>
                    {icon}
                  </Icon>
                  {label}
                </a>
              ))}
            </div>
          </div>
          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 style={title}>{group.title}</h2>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    <a className="flk" href={href} style={link}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="ftc">
            <h2 style={title}>
              <a className="flk" href={contact.href} style={{ color: gold, textUnderlineOffset: 4 }}>
                {contact.title}
              </a>
            </h2>
            <address style={{ fontStyle: 'normal', maxWidth: 330 }}>
              <a className="flk" href={contact.phoneHref} style={link}>
                {contact.phone}
              </a>
              <br />
              <a className="flk" href={`mailto:${contact.email}`} style={link}>
                {contact.email}
              </a>
              <p style={{ margin: '6px 0 0' }}>{contact.address}</p>
            </address>
          </div>
        </div>
        <div style={{ marginTop: 28, borderTop: '1px solid rgba(255,255,255,.16)', padding: '14px 0 18px', display: 'flex', flexWrap: 'wrap', gap: '4px 28px', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ margin: 0 }}>{legal.copyright}</p>
          <p style={{ margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0 24px' }}>
            {legal.links.map((label) => (
              <span key={label} style={link}>
                {label}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
