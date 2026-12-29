import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, gold, green, grey, tight, wrap } from '../../../../shared/theme'
import { coCreateContent } from './data'

export default function HireChannelPartnerCoCreateDesktop() {
  return (
    <section style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <Reveal>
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
            {coCreateContent.title}
          </h2>

          <ol className="z3o" style={{ margin: '28px 0 0', padding: 0, display: 'grid' }}>
            {coCreateContent.steps.map((step) => (
              <li key={step.title} style={{ listStyle: 'none', borderTop: `4px solid ${gold}`, paddingTop: 16 }}>
                <h3 style={{ margin: 0, color: green, fontSize: 27, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                  {step.title}
                </h3>
                <p style={{ margin: '6px 0 0', fontSize: 18, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{step.body}</p>
              </li>
            ))}
          </ol>

          <div
            className="cgr"
            style={{
              marginTop: 'clamp(40px, 4.2cqw, 60px)',
              background: '#EEF5F2',
              borderRadius: 16,
              padding: 'clamp(26px, 3.2cqw, 46px) clamp(20px, 3.4cqw, 50px)',
              display: 'grid',
              alignItems: 'center',
              boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)',
            }}
          >
            <div>
              <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>{coCreateContent.afterEyebrow}</p>
              <h3 style={{ margin: 0, color: green, fontSize: 29, lineHeight: 1.18, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                {coCreateContent.afterTitle}
              </h3>
              <p style={{ margin: '8px 0 0', fontSize: 18, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{coCreateContent.afterBody}</p>
              <div style={{ marginTop: 10 }}>
                <SmartLink
                  href={coCreateContent.afterLinkHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    minHeight: 44,
                    color: green,
                    fontSize: 18,
                    lineHeight: 1.35,
                    fontWeight: 600,
                    textUnderlineOffset: 5,
                    textDecorationThickness: 2,
                  }}
                >
                  {coCreateContent.afterLinkLabel}
                </SmartLink>
              </div>
            </div>

            <ul style={{ margin: 0, padding: 0 }}>
              {coCreateContent.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  style={{
                    listStyle: 'none',
                    borderTop: '1px solid rgba(11, 59, 54, 0.24)',
                    padding: '11px 0',
                    fontSize: 20,
                    lineHeight: 1.28,
                    letterSpacing: tight,
                    fontWeight: 600,
                    color: green,
                  }}
                >
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
