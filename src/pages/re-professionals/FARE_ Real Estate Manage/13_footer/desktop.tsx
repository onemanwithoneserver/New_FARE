import { EnvelopeSimple, MapPin, PhoneCall } from '@phosphor-icons/react'
import type { CSSProperties } from 'react'
import logo from '../../../../assets/images/home/fare-logo-white.png'
import { gold, greenDeep } from '../../../../shared/theme'
import { SmartLink } from '../../../../shared/SmartLink'
import { Icon } from '../../../../shared/ui'
import { contact, legal, linkGroups, socials, tagline } from './data'

const title: CSSProperties = { margin: '0 0 12px', color: gold, fontSize: 16, lineHeight: 1.4, fontWeight: 600 }
const link: CSSProperties = {
  color: '#EAE3CE',
  textDecorationLine: 'underline',
  textDecorationStyle: 'dotted',
  textDecorationThickness: '1.5px',
  textDecorationColor: 'rgba(230, 194, 88, 0.56)',
  textUnderlineOffset: 5,
  display: 'inline-block',
  padding: '5px 0',
}
const contactRow: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 9,
  color: '#EAE3CE',
  textDecorationLine: 'underline',
  textDecorationStyle: 'dotted',
  textDecorationThickness: '1.5px',
  textDecorationColor: 'rgba(230, 194, 88, 0.56)',
  textUnderlineOffset: 5,
  padding: '5px 0',
}
const social: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 42,
  height: 42,
  boxSizing: 'border-box',
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.16)',
  color: '#EAE3CE',
  textDecoration: 'none',
}

export default function FooterDesktop() {
  return (
    <footer
      className="ftq"
      style={{
        background: `linear-gradient(180deg, #08302B 0%, ${greenDeep} 100%)`,
        borderTop: '2px solid rgba(230,194,88,0.34)',
        color: '#AEC5C3',
        fontSize: 15.5,
        lineHeight: 1.58,
      }}
    >
      <div style={{ maxWidth: 1296, margin: '0 auto', padding: '48px clamp(20px, 3.4cqw, 48px) 0', boxSizing: 'content-box' }}>
        <div className="ftg">
          <div className="ftb">
            <img src={logo} alt="FARE, Finishing Academy for Real Estate" style={{ width: 126, height: 'auto', display: 'block' }} />
            <p style={{ margin: '14px 0 18px', maxWidth: 300, color: '#C2D4D2' }}>{tagline}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {socials.map(({ kind, label, href, icon }) => (
                <a
                  key={label}
                  className={`flk fsoc fsoc-${kind}`}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={label}
                  title={label}
                  style={social}
                >
                  <Icon size={18} strokeWidth={1.9}>
                    {icon}
                  </Icon>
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
                    <SmartLink className="flk" href={href} style={link}>
                      {label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="ftc">
            <h2 style={title}>
              <SmartLink
                className="flk"
                href={contact.href}
                style={{
                  color: gold,
                  textDecorationLine: 'underline',
                  textDecorationStyle: 'dotted',
                  textDecorationThickness: '1.5px',
                  textDecorationColor: 'rgba(230, 194, 88, 0.72)',
                  textUnderlineOffset: 5,
                }}
              >
                {contact.title}
              </SmartLink>
            </h2>
            <address style={{ fontStyle: 'normal', maxWidth: 330, display: 'grid', gap: 2 }}>
              <a className="flk" href={contact.phoneHref} style={contactRow}>
                <PhoneCall aria-hidden="true" size={16} weight="duotone" style={{ color: gold, flex: 'none' }} />
                <span>{contact.phone}</span>
              </a>
              <a className="flk" href={`mailto:${contact.email}`} style={contactRow}>
                <EnvelopeSimple aria-hidden="true" size={16} weight="duotone" style={{ color: gold, flex: 'none' }} />
                <span>{contact.email}</span>
              </a>
              <p style={{ margin: '6px 0 0', display: 'flex', alignItems: 'flex-start', gap: 9, color: '#B4C9C7' }}>
                <MapPin aria-hidden="true" size={16} weight="duotone" style={{ color: gold, flex: 'none', marginTop: 4 }} />
                <span>{contact.address}</span>
              </p>
            </address>
          </div>
        </div>
        <div
          style={{
            marginTop: 34,
            borderTop: '1px solid rgba(255,255,255,0.14)',
            padding: '16px 0 22px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px 28px',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 14.5,
          }}
        >
          <p style={{ margin: 0 }}>{legal.copyright}</p>
          <p style={{ margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0 24px' }}>
            {legal.links.map((label) => (
              <span key={label} className="flk" style={{ ...link, cursor: 'default' }}>
                {label}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
