import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, green, grey, tight, wrap } from '../../../../shared/theme'
import { associatesCtaContent } from './data'

export default function HireAssociatesCtaDesktop() {
  return (
    <>
      <section id="book" style={{ padding: 'clamp(40px, 4cqw, 56px) clamp(20px, 3.4cqw, 48px) clamp(56px, 5.6cqw, 80px)' }}>
        <div style={wrap}>
          <Reveal>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', margin: '0 0 clamp(28px, 3cqw, 40px)' }}>
              <ShieldCheck aria-hidden="true" size={28} strokeWidth={1.7} style={{ color: darkGold, flex: 'none', display: 'block' }} />
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: grey }}>
                <strong style={{ fontWeight: 600, color: green }}>{associatesCtaContent.shieldStrong}</strong>
                {associatesCtaContent.shieldRest}
              </p>
            </div>

            <div
              className="pst"
              style={{
                background: '#F0F5F2',
                borderRadius: 16,
                display: 'flex',
                gap: '24px 40px',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.12)',
              }}
            >
              <div>
                <h2
                  style={{
                    margin: 0,
                    color: green,
                    fontWeight: 600,
                    letterSpacing: tight,
                    fontSize: 'clamp(28px, 2.9cqw, 42px)',
                    lineHeight: 1.08,
                    textWrap: 'balance',
                  }}
                >
                  {associatesCtaContent.title}
                </h2>
                <p style={{ margin: '8px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{associatesCtaContent.subtitle}</p>
              </div>
              <div className="tb2" style={{ flex: 'none', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={associatesCtaContent.primaryCta.href}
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
                    background: green,
                    color: '#FFFFFF',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    <span>{associatesCtaContent.primaryCta.label}</span>
                    <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
                  </span>
                </a>
                <a
                  href={associatesCtaContent.secondaryCta.href}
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
                    background: 'transparent',
                    color: green,
                    boxShadow: 'inset 0 0 0 1px rgba(11, 59, 54, 0.24)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    {associatesCtaContent.secondaryCta.label}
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
          <span style={{ fontSize: 18, lineHeight: 1.5, color: grey }}>{associatesCtaContent.nextPrompt}</span>
          <SmartLink
            href={associatesCtaContent.nextLinkHref}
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
            <span>{associatesCtaContent.nextLinkLabel}</span>
            <ArrowRight aria-hidden="true" size={19} strokeWidth={2.4} style={{ flex: 'none' }} />
          </SmartLink>
        </div>
      </nav>
    </>
  )
}
