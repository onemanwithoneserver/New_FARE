import { CheckCircle2, CircleAlert, Target } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, h2, h3, lead, line, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { Button, IconBadge } from '../../../../shared/ui'
import { callout, gaps, gapsTitle, subtitle, title } from './data'

export function LostSection({ children }: { children: ReactNode }) {
  return (
    <section id="lost" style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{title}</h2>
          <p style={lead}>{subtitle}</p>
        </Reveal>
        {children}
        <Reveal delay={0.05}>
          <div className="zgw" style={{ display: 'grid', marginTop: 'clamp(50px, 5.2cqw, 78px)', alignItems: 'start' }}>
            <h3 style={h3}>{gapsTitle}</h3>
            <ul style={{ margin: 0, padding: 0, borderBottom: line(0.18) }}>
              {gaps.map(([strength, gap]) => (
                <li
                  key={strength}
                  className="zg"
                  style={{
                    listStyle: 'none',
                    display: 'grid',
                    borderTop: line(0.18),
                    padding: '16px 8px',
                    fontSize: 'clamp(17.5px, 1.38cqw, 19.5px)',
                    lineHeight: 1.42,
                    borderRadius: 4,
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontWeight: 600, color: green }}>
                    <CheckCircle2 aria-hidden="true" size={18} strokeWidth={2} style={{ color: '#1F7A70', flex: 'none', marginTop: 4 }} />
                    <span>{strength}</span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontWeight: 600, color: darkGold }}>
                    <CircleAlert aria-hidden="true" size={18} strokeWidth={2} style={{ color: darkGold, flex: 'none', marginTop: 4 }} />
                    <span>{gap}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div
            style={{
              marginTop: 'clamp(32px, 3.4cqw, 48px)',
              background: '#FAF3DD',
              border: '1px solid rgba(10,61,55,0.1)',
              borderLeft: `4px solid ${gold}`,
              borderRadius: 8,
              padding: 'clamp(24px, 2.8cqw, 38px) clamp(20px, 3.4cqw, 46px)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px 36px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ flex: '1 1 420px', display: 'flex', alignItems: 'center', gap: 18 }}>
              <IconBadge size={44} radius={8} background="#FFFFFF" color={green} borderColor="rgba(11,59,54,0.1)">
                <Target size={21} strokeWidth={1.9} />
              </IconBadge>
              <p
                style={{
                  margin: 0,
                  color: green,
                  fontSize: 'clamp(23px, 2.35cqw, 34px)',
                  lineHeight: 1.15,
                  fontWeight: 600,
                  letterSpacing: tight,
                  textWrap: 'balance',
                }}
              >
                {callout.text}
              </p>
            </div>
            <Button href={callout.href}>{callout.action}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
