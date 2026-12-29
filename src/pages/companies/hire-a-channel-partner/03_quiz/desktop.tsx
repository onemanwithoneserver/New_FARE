import { CheckCircle, Info } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, grey, tight, wrap } from '../../../../shared/theme'
import { quizContent, type QuizProps } from './data'

export default function HireChannelPartnerQuizDesktop({ selectedId, onSelect }: QuizProps) {
  const chosen = quizContent.options.find((opt) => opt.id === selectedId) ?? null

  return (
    <section id="quiz" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <Reveal>
          <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>{quizContent.eyebrow}</p>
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
            {quizContent.title}
          </h2>
          <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{quizContent.subtitle}</p>

          <div className="cqz" style={{ display: 'grid', marginTop: 'clamp(26px, 2.8cqw, 40px)' }}>
            <div
              style={{
                background: '#EBF3F0',
                borderRadius: 8,
                padding: 'clamp(26px, 3.4cqw, 50px) clamp(20px, 3.4cqw, 50px)',
                boxShadow: '0 14px 34px -22px rgba(6,38,34,0.14)',
              }}
            >
              <p style={{ margin: '0 0 14px', color: darkGold, fontSize: 18, lineHeight: 1.35, fontWeight: 600 }}>{quizContent.buyerPrompt}</p>

              <div
                className="cch"
                style={{
                  background: '#F4F0E5',
                  borderRadius: 8,
                  padding: 'clamp(18px, 2cqw, 26px)',
                  boxShadow: '0 8px 20px -14px rgba(6,38,34,0.12)',
                }}
              >
                <p className="cbi" style={{ background: '#FFFFFF', color: green }}>
                  {quizContent.buyerMessage}
                  <span style={{ display: 'block', marginTop: 6, fontSize: 15, lineHeight: 1.4, fontWeight: 400, letterSpacing: 0, color: grey }}>
                    {quizContent.buyerTime}
                  </span>
                </p>

                <div style={{ marginTop: 12, minHeight: 52, display: 'flex', justifyContent: 'flex-end' }}>
                  {chosen ? (
                    <p
                      className="cbo"
                      style={{
                        background: chosen.strong ? green : '#FFFFFF',
                        color: chosen.strong ? '#FFFFFF' : green,
                        fontSize: 18,
                        lineHeight: 1.38,
                        fontWeight: 600,
                        boxShadow: chosen.strong ? 'none' : '0 8px 18px -12px rgba(6,38,34,0.18)',
                      }}
                    >
                      {chosen.text}
                    </p>
                  ) : (
                    <span className="cbo cdt" aria-hidden="true" style={{ background: '#F4F0E5' }}>
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </div>
              </div>

              <p style={{ margin: '24px 0 12px', fontSize: 18, lineHeight: 1.4, fontWeight: 600, color: green }}>{quizContent.questionPrompt}</p>

              <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 10 }}>
                {quizContent.options.map((opt) => {
                  const active = opt.id === selectedId
                  return (
                    <li key={opt.id} style={{ listStyle: 'none' }}>
                      <button
                        type="button"
                        className="qo"
                        aria-pressed={active}
                        onClick={() => onSelect(opt.id)}
                        style={{
                          font: 'inherit',
                          fontWeight: 600,
                          fontSize: 18,
                          lineHeight: 1.3,
                          cursor: 'pointer',
                          width: '100%',
                          textAlign: 'left',
                          border: 0,
                          borderRadius: 8,
                          background: active ? green : '#FFFFFF',
                          color: active ? '#FFFFFF' : green,
                          padding: '15px 20px',
                          textWrap: 'pretty',
                          boxShadow: active ? `inset 0 0 0 2px ${gold}` : '0 8px 20px -14px rgba(6,38,34,0.12)',
                        }}
                      >
                        {opt.text}
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div aria-live="polite" style={{ marginTop: chosen ? 14 : 0 }}>
                {chosen && (
                  <div
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                      borderRadius: 8,
                      padding: '13px 16px',
                      background: chosen.strong ? '#E3EFEC' : '#FBF3DB',
                      color: green,
                      fontSize: 16.5,
                      lineHeight: 1.45,
                      fontWeight: 500,
                    }}
                  >
                    {chosen.strong ? (
                      <CheckCircle aria-hidden="true" size={21} weight="duotone" style={{ color: green, flex: 'none', marginTop: 2 }} />
                    ) : (
                      <Info aria-hidden="true" size={21} weight="duotone" style={{ color: darkGold, flex: 'none', marginTop: 2 }} />
                    )}
                    <span>{chosen.feedback}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="crs" style={{ display: 'grid', gap: 14 }}>
              {quizContent.results.map((res) => (
                <div
                  key={res.title}
                  style={{
                    background: res.bg,
                    borderRadius: 8,
                    padding: 'clamp(24px, 2.6cqw, 36px) clamp(20px, 2.6cqw, 36px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                  }}
                >
                  <h3 style={{ margin: 0, color: green, fontSize: 29, lineHeight: 1.18, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                    {res.title}
                  </h3>
                  <p style={{ margin: '10px 0 0', fontSize: 18, lineHeight: 1.55, color: res.textColor, textWrap: 'pretty' }}>{res.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
