import { ArrowRight } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, gold, green, grey, tight, wrap } from '../../../../shared/theme'
import { teamCtaContent } from './data'

export default function ImproveTeamCtaDesktop() {
  return (
    <>
      <section id="book" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) clamp(56px, 5.6cqw, 80px)' }}>
        <div style={wrap}>
          <Reveal>
            <div
              className="pst"
              style={{
                background: green,
                borderRadius: 16,
                display: 'flex',
                gap: '24px 40px',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h2
                  style={{
                    margin: 0,
                    color: '#FFFFFF',
                    fontWeight: 600,
                    letterSpacing: tight,
                    fontSize: 'clamp(28px, 2.9cqw, 42px)',
                    lineHeight: 1.08,
                    textWrap: 'balance',
                  }}
                >
                  {teamCtaContent.title}
                </h2>
                <p style={{ margin: '8px 0 0', fontSize: 20, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>{teamCtaContent.subtitle}</p>
              </div>
              <div className="tb2" style={{ flex: 'none', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={teamCtaContent.primaryCta.href}
                  target="_blank"
                  rel="noopener"
                  className="btn"
                  style={{
                    display: 'inline-block',
                    textDecoration: 'none',
                    boxSizing: 'border-box',
                    borderRadius: 10,
                    fontSize: 17,
                    lineHeight: '24px',
                    fontWeight: 600,
                    textAlign: 'center',
                    padding: '14px 26px',
                    background: gold,
                    color: green,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    <span>{teamCtaContent.primaryCta.label}</span>
                    <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
                  </span>
                </a>
                <a
                  href={teamCtaContent.secondaryCta.href}
                  target="_blank"
                  rel="noopener"
                  className="btn"
                  style={{
                    display: 'inline-block',
                    textDecoration: 'none',
                    boxSizing: 'border-box',
                    borderRadius: 10,
                    fontSize: 17,
                    lineHeight: '24px',
                    fontWeight: 600,
                    textAlign: 'center',
                    padding: '14px 26px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#FFFFFF',
                    boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.3)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    {teamCtaContent.secondaryCta.label}
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <nav className="nxt" aria-label="Next" style={{ padding: '0 clamp(20px, 3.4cqw, 48px) clamp(40px, 4cqw, 56px)' }}>
        <div
          style={{
            maxWidth: 1296,
            margin: '0 auto',
            borderTop: '1px solid rgba(11, 59, 54, 0.2)',
            paddingTop: 22,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px 14px',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 18, lineHeight: 1.5, color: grey }}>{teamCtaContent.nextPrompt}</span>
          <SmartLink
            href={teamCtaContent.nextLinkHref}
            style={{
              display: 'inline-flex',
              gap: 8,
              alignItems: 'center',
              minHeight: 44,
              fontSize: 18,
              lineHeight: 1.4,
              fontWeight: 600,
              color: darkGold,
              textUnderlineOffset: 5,
            }}
          >
            <span>{teamCtaContent.nextLinkLabel}</span>
            <ArrowRight aria-hidden="true" size={19} strokeWidth={2.4} style={{ flex: 'none' }} />
          </SmartLink>
        </div>
      </nav>
    </>
  )
}
