import { CheckCircle2, CircleAlert, Target } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { DotPattern } from '../../../../shared/AnimatedUI'
import { ContextDialog } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, h2, h3Small, lead, line, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge } from '../../../../shared/ui'
import { callout, gaps, gapsTitle, subtitle, title } from './data'

export function LostSection({ children }: { children: ReactNode }) {
  const [gapsOpen, setGapsOpen] = useState(false)

  return (
    <section id="lost" style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{title}</h2>
          <p style={lead}>{subtitle}</p>
        </Reveal>
        {children}

        <Reveal delay={0.05}>
          <div
            style={{
              marginTop: 'clamp(28px, 3cqw, 40px)',
              background: '#F4F0E5',
              borderRadius: 8,
              border: '1px solid rgba(10,61,55,0.09)',
              padding: '18px 24px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px 24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <IconBadge size={40} radius={8} background="#FFFFFF" color={darkGold}>
                <CircleAlert size={20} strokeWidth={2} />
              </IconBadge>
              <h3 style={{ ...h3Small, fontSize: 'clamp(19px, 1.6cqw, 23px)' }}>{gapsTitle}</h3>
            </div>
            <button
              type="button"
              onClick={() => setGapsOpen(true)}
              className="exp-toggle-all"
              style={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 18px',
                borderRadius: 999,
                border: '1px solid rgba(10,61,55,0.16)',
                background: '#FFFFFF',
                color: green,
                fontFamily: 'inherit',
                fontSize: 15,
                lineHeight: 1.3,
                fontWeight: 600,
              }}
            >
              <span>See details</span>
              <ArrowIcon size={15} />
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              marginTop: 18,
              background: 'linear-gradient(135deg, #FAF3DD 0%, #F4E6B8 100%)',
              border: '1px solid rgba(150,110,27,0.22)',
              borderTop: `3px solid ${gold}`,
              borderRadius: 8,
              padding: 'clamp(24px, 2.8cqw, 36px) clamp(20px, 3.2cqw, 42px)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px 36px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <DotPattern color="rgba(150,110,27,0.14)" gap={20} opacity={0.45} />
            <div style={{ position: 'relative', zIndex: 1, flex: '1 1 420px', display: 'flex', alignItems: 'center', gap: 18 }}>
              <IconBadge size={44} radius={8} background="#FFFFFF" color={green} borderColor="rgba(11,59,54,0.1)">
                <Target size={21} strokeWidth={1.9} />
              </IconBadge>
              <p
                style={{
                  margin: 0,
                  color: green,
                  fontSize: 'clamp(22px, 2.2cqw, 32px)',
                  lineHeight: 1.18,
                  fontWeight: 600,
                  letterSpacing: tight,
                  textWrap: 'balance',
                }}
              >
                {callout.text}
              </p>
            </div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <Button href={callout.href}>{callout.action}</Button>
            </div>
          </div>
        </Reveal>
      </div>

      <ContextDialog
        open={gapsOpen}
        onClose={() => setGapsOpen(false)}
        eyebrow={subtitle}
        title={gapsTitle}
        maxWidth={680}
        footerNote={callout.text}
      >
        <ul style={{ margin: 0, padding: 0, borderBottom: line(0.16) }}>
          {gaps.map(([strength, gap]) => (
            <li
              key={strength}
              style={{
                listStyle: 'none',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '8px 20px',
                borderTop: line(0.16),
                padding: '14px 4px',
                fontSize: 16.5,
                lineHeight: 1.42,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontWeight: 600, color: green }}>
                <CheckCircle2 aria-hidden="true" size={18} strokeWidth={2} style={{ color: '#1F7A70', flex: 'none', marginTop: 3 }} />
                <span>{strength}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontWeight: 600, color: darkGold }}>
                <CircleAlert aria-hidden="true" size={18} strokeWidth={2} style={{ color: darkGold, flex: 'none', marginTop: 3 }} />
                <span>{gap}</span>
              </span>
            </li>
          ))}
        </ul>
      </ContextDialog>
    </section>
  )
}
