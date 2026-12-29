import type { CSSProperties, ReactNode } from 'react'
import logo from '../assets/fare-logo.png'
import { green } from '../shared/theme'
import { Icon } from '../shared/ui'
import { languages, loginHref, navItems, type HeaderProps } from './data'

export function HeaderShell({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: '16px clamp(20px, 3.4cqw, 48px) 0' }}>
      <header
        className="hd"
        style={{
          maxWidth: 1296,
          margin: '0 auto',
          boxSizing: 'border-box',
          background: 'rgba(255,255,255,.86)',
          borderRadius: 26,
          boxShadow: '0 0 0 1px rgba(11,59,54,.1)',
          padding: '10px 14px 10px 22px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px 24px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <a href="/" style={{ display: 'block' }}>
          <img
            src={logo}
            alt="FARE, Finishing Academy for Real Estate"
            className="hlogo"
            style={{ width: 98, height: 'auto', aspectRatio: '1680 / 869', display: 'block' }}
          />
        </a>
        {children}
      </header>
    </div>
  )
}

const linkStyle: CSSProperties = { color: green, textDecoration: 'none', padding: '9px 14px', borderRadius: 999 }

export function MainNav({ className, openMenu, onToggleMenu }: Pick<HeaderProps, 'openMenu' | 'onToggleMenu'> & { className: string }) {
  return (
    <nav
      id="mainnav"
      aria-label="Main"
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', gap: '0 4px', margin: '0 -14px', fontSize: 16, lineHeight: '26px', fontWeight: 600 }}
    >
      {navItems.map((item) =>
        'links' in item ? (
          <div key={item.id} className={openMenu === item.id ? 'hsub on' : 'hsub'}>
            <button
              type="button"
              className="hsb"
              onClick={() => onToggleMenu(item.id)}
              aria-expanded={openMenu === item.id}
              aria-controls={item.id}
              style={{ background: 'transparent' }}
            >
              {item.label}
              <Icon size={16} strokeWidth={2.6} style={undefined}>
                <path d="M6 9l6 6 6-6" />
              </Icon>
            </button>
            <div id={item.id} className="hsp">
              {item.links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ) : (
          <a
            key={item.label}
            href={item.href}
            aria-current={item.current ? 'page' : undefined}
            style={{ ...linkStyle, background: item.current ? '#F2EDE1' : 'transparent' }}
          >
            {item.label}
          </a>
        ),
      )}
    </nav>
  )
}

export function LanguageSwitch({ language, onLanguage, compact }: Pick<HeaderProps, 'language' | 'onLanguage'> & { compact?: boolean }) {
  return (
    <div role="group" aria-label="Language" className="hlang" style={{ display: 'flex', background: '#F2EEE1', borderRadius: 999, padding: 3, fontSize: 15 }}>
      {languages.map(({ code, name, short }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={name}
          aria-pressed={language === code}
          onClick={() => onLanguage(code)}
          style={{
            boxSizing: 'content-box',
            border: 0,
            cursor: 'pointer',
            fontFamily: 'inherit',
            fontSize: 'inherit',
            fontWeight: 600,
            padding: '8px 15px',
            lineHeight: '24px',
            borderRadius: 999,
            color: language === code ? '#FFFFFF' : green,
            background: language === code ? green : 'none',
          }}
        >
          <span>{compact ? short : name}</span>
        </button>
      ))}
    </div>
  )
}

export function LoginLink() {
  return (
    <a
      href={loginHref}
      className="hlogin"
      style={{
        flex: 'none',
        color: '#FFFFFF',
        background: green,
        textDecoration: 'none',
        fontSize: 15,
        fontWeight: 600,
        lineHeight: '24px',
        padding: '11px 22px',
        borderRadius: 999,
        whiteSpace: 'nowrap',
      }}
    >
      Log in
    </a>
  )
}
