import { FaqAccordionSection } from '../../../shared/FaqAccordion'
import { SmartLink } from '../../../shared/SmartLink'
import { darkGold, gold, green, grey, tight } from '../../../shared/theme'
import { ArrowIcon } from '../../../shared/ui'
import { faqBanner, faqHeading, faqNextNav, trainerFaqItems } from './data'

export default function TrainersFaqDesktop() {
  return (
    <>
      <FaqAccordionSection
        heading={faqHeading}
        items={trainerFaqItems}
        leftLabel="Trainers"
        topSub="Trainer partnership"
        pills={['Keep Your Brand', 'Own Your Content', 'Built-in Tools']}
        afterContent={
          <div
            style={{
              margin: '32px 0 0',
              background: '#EBF3F0',
              boxShadow: `inset 0 4px 0 ${gold}`,
              borderRadius: 8,
              padding: '24px clamp(22px, 3cqw, 40px) 22px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '18px 32px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p
              style={{
                margin: 0,
                color: green,
                fontWeight: 600,
                letterSpacing: tight,
                fontSize: 'clamp(23px, 2cqw, 29px)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              {faqBanner.lead}
              <span style={{ color: darkGold }}>{faqBanner.accent}</span>
            </p>
            <div>
              <a
                href={faqBanner.ctaHref}
                target="_blank"
                rel="noopener"
                className="btn fare-shimmer-btn"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'inline-block',
                  textDecoration: 'none',
                  boxSizing: 'border-box',
                  borderRadius: 8,
                  fontSize: 17,
                  lineHeight: '24px',
                  fontWeight: 600,
                  textAlign: 'center',
                  padding: '14px 26px',
                  background: green,
                  color: '#FFFFFF',
                }}
              >
                <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <span>{faqBanner.ctaLabel}</span>
                  <ArrowIcon size={18} />
                </span>
              </a>
            </div>
          </div>
        }
      />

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
          <span style={{ fontSize: 18, lineHeight: 1.5, color: grey }}>{faqNextNav.prompt}</span>
          <SmartLink
            href={faqNextNav.href}
            className="fare-link"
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
            <span>{faqNextNav.linkLabel}</span>
            <ArrowIcon size={19} />
          </SmartLink>
        </div>
      </nav>
    </>
  )
}
