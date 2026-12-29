import { MessageCircle } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, ring, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { channelPartnerFaqItems, faqHeading } from './data'

export default function HireChannelPartnerFaqDesktop() {
  return (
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
            {channelPartnerFaqItems.map((item) => (
              <li
                key={item.question}
                style={{
                  background: '#FFFFFF',
                  borderRadius: 12,
                  overflow: 'hidden',
                  boxShadow: ring(0.1),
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
                  <MessageCircle aria-hidden="true" size={22} strokeWidth={1.9} style={{ color: darkGold, flex: 'none' }} />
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
        </Reveal>
      </div>
    </section>
  )
}
