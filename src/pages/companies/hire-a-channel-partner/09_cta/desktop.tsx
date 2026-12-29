import { ArrowRight } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { green, grey, tight, wrap } from '../../../../shared/theme'
import { ctaContent } from './data'

export default function HireChannelPartnerCtaDesktop() {
  return (
    <section
      id="book"
      style={{
        background: '#F0F5F2',
        marginTop: 'clamp(50px, 4.9cqw, 72px)',
        padding: 'clamp(48px, 4.7cqw, 68px) clamp(20px, 3.4cqw, 48px)',
        boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.12)',
      }}
    >
      <Reveal>
        <div
          style={{
            ...wrap,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '26px 60px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 460px' }}>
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
              {ctaContent.titleLead}
              <span style={{ color: '#1F7A70', display: 'block' }}>{ctaContent.titleAccent}</span>
            </h2>
            <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{ctaContent.subtitle}</p>
          </div>
          <a
            href={ctaContent.buttonHref}
            target="_blank"
            rel="noopener"
            className="btn"
            style={{
              display: 'inline-block',
              textDecoration: 'none',
              boxSizing: 'border-box',
              borderRadius: 10,
              fontSize: 19,
              lineHeight: '24px',
              fontWeight: 600,
              textAlign: 'center',
              padding: '18px 32px',
              background: green,
              color: '#FFFFFF',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <span>{ctaContent.buttonLabel}</span>
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  )
}
