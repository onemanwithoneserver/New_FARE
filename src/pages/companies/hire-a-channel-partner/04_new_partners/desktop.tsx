import { ShieldCheck } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, tight, wrap } from '../../../../shared/theme'
import { newPartnersContent } from './data'

export default function HireChannelPartnerNewPartnersDesktop() {
  return (
    <section id="new" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <Reveal>
          <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>{newPartnersContent.eyebrow}</p>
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
            {newPartnersContent.title}
          </h2>
          <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{newPartnersContent.subtitle}</p>

          <ol className="z3b" style={{ margin: 'clamp(26px, 2.8cqw, 40px) 0 0', padding: 0, display: 'grid' }}>
            {newPartnersContent.steps.map((step) => (
              <li
                key={step.number}
                style={{
                  listStyle: 'none',
                  background: step.bg,
                  borderRadius: 8,
                  padding: '28px 26px 30px',
                  boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: step.badgeBg,
                    color: step.badgeColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 17,
                    fontWeight: 600,
                  }}
                >
                  {step.number}
                </span>
                <div style={{ margin: '14px 0 16px' }}>
                  <h3 style={{ margin: 0, color: green, fontSize: 27, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                    {step.title}
                  </h3>
                </div>
                <ul style={{ margin: 0, padding: 0 }}>
                  {step.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        listStyle: 'none',
                        borderTop: '1px solid rgba(10, 61, 55, 0.09)',
                        padding: '8px 0',
                        fontSize: 18,
                        lineHeight: 1.35,
                        fontWeight: 600,
                        color: green,
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div style={{ marginTop: 24, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <ShieldCheck aria-hidden="true" size={28} weight="duotone" style={{ color: darkGold, flex: 'none', display: 'block' }} />
            <p style={{ margin: 0, fontSize: 20, lineHeight: 1.45, fontWeight: 600, color: green }}>
              {newPartnersContent.verifiedLead}
              <span style={{ fontWeight: 400, color: grey }}>{newPartnersContent.verifiedRest}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
