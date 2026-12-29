import { ArrowRight, ChatCircleDots } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { SmartLink } from '../../../shared/SmartLink'
import { darkGold, gold, green, grey, sectionStyle, tight, wrap } from '../../../shared/theme'
import { faqBanner, faqHeading, faqNextNav, trainerFaqItems } from './data'

export default function TrainersFaqDesktop() {
  return (
    <>
      <section style={{ ...sectionStyle, paddingTop: 40, paddingBottom: 48, overflow: 'hidden' }}>
        <div style={wrap}>
          <Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 64px', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 26 }}>
              <div style={{ flex: '1 1 460px', maxWidth: 820 }}>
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
                  {faqHeading}
                </h2>
              </div>
            </div>

            <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 10 }}>
              {trainerFaqItems.map((item) => (
                <li
                  key={item.question}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 8,
                    overflow: 'hidden',
                    boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    listStyle: 'none',
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      flex: '1 1 290px',
                      boxSizing: 'border-box',
                      padding: '15px 24px',
                      display: 'flex',
                      gap: 13,
                      alignItems: 'center',
                      fontSize: 18,
                      lineHeight: 1.45,
                      fontWeight: 600,
                      color: green,
                    }}
                  >
                    <ChatCircleDots aria-hidden="true" size={22} weight="duotone" style={{ color: darkGold, flex: 'none' }} />
                    <span>{item.question}</span>
                  </p>
                  <p
                    style={{
                      margin: 0,
                      flex: '1.25 1 290px',
                      boxSizing: 'border-box',
                      padding: '15px 24px',
                      background: '#FAF6EC',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: 18,
                      lineHeight: 1.45,
                      color: '#1D1D1F',
                      textWrap: 'pretty',
                    }}
                  >
                    {item.answer}
                  </p>
                </li>
              ))}
            </ul>

            <div
              style={{
                margin: '24px 0 0',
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
                  className="btn"
                  style={{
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
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    <span>{faqBanner.ctaLabel}</span>
                    <ArrowRight aria-hidden="true" size={18} weight="bold" />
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
          <span style={{ fontSize: 18, lineHeight: 1.5, color: grey }}>{faqNextNav.prompt}</span>
          <SmartLink
            href={faqNextNav.href}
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
            <ArrowRight aria-hidden="true" size={19} weight="bold" style={{ flex: 'none' }} />
          </SmartLink>
        </div>
      </nav>
    </>
  )
}
