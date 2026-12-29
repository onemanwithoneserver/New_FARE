import type { ReactNode } from 'react'
import { darkGold, green, h2, h3, lead, line, ring, sectionStyle, tight, wrap } from '../shared/theme'
import { Button } from '../shared/ui'
import { callout, gaps, gapsTitle, subtitle, title } from './data'

export function LostSection({ children }: { children: ReactNode }) {
  return (
    <section id="lost" style={sectionStyle}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <p style={lead}>{subtitle}</p>
        {children}
        <div className="zgw" style={{ display: 'grid', marginTop: 'clamp(48px, 5cqw, 74px)' }}>
          <h3 style={h3}>{gapsTitle}</h3>
          <ul style={{ margin: 0, padding: 0, borderBottom: line(0.22) }}>
            {gaps.map(([strength, gap]) => (
              <li key={strength} className="zg" style={{ listStyle: 'none', display: 'grid', borderTop: line(0.22), padding: '16px 0', fontSize: 'clamp(18px, 1.4cqw, 20px)', lineHeight: 1.4 }}>
                <span style={{ fontWeight: 600, color: green }}>{strength}</span>
                <span style={{ fontWeight: 600, color: darkGold }}>{gap}</span>
              </li>
            ))}
          </ul>
        </div>
        <div
          style={{
            marginTop: 'clamp(30px, 3.2cqw, 46px)',
            background: '#FAF3DD',
            borderRadius: 16,
            padding: 'clamp(24px, 2.8cqw, 40px) clamp(20px, 3.4cqw, 50px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px 40px',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: ring(0.09),
          }}
        >
          <p style={{ margin: 0, flex: '1 1 420px', color: green, fontSize: 'clamp(25px, 2.5cqw, 36px)', lineHeight: 1.12, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
            {callout.text}
          </p>
          <Button href={callout.href}>{callout.action}</Button>
        </div>
      </div>
    </section>
  )
}
