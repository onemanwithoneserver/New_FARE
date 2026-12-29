import { LottieVerifiedPulse } from '../../../../shared/AnimatedIllustrations'
import { BorderBeam, NumberTicker } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, sageMist, tight, wrap } from '../../../../shared/theme'
import { existingPartnersContent } from './data'

export default function HireChannelPartnerExistingDesktop() {
  return (
    <section id="ready" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <Reveal>
          <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>{existingPartnersContent.eyebrow}</p>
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
            {existingPartnersContent.title}
          </h2>
          <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{existingPartnersContent.subtitle}</p>

          <ol className="cst" style={{ margin: 'clamp(26px, 2.8cqw, 40px) 0 0', padding: 0, display: 'grid', borderBottom: `5px solid ${green}` }}>
            {existingPartnersContent.stages.map((stage) => (
              <li
                key={stage.title}
                className={stage.className}
                style={{
                  listStyle: 'none',
                  boxSizing: 'border-box',
                  background: stage.bg,
                  color: green,
                  borderRadius: '8px 8px 0 0',
                  padding: '24px 24px 26px',
                }}
              >
                <h3 style={{ margin: 0, color: green, fontSize: 27, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                  {stage.title}
                </h3>
                <p style={{ margin: '6px 0 0', fontSize: 17, lineHeight: 1.45, fontWeight: 500, textWrap: 'pretty' }}>{stage.body}</p>
              </li>
            ))}
          </ol>

          <div className="clb" style={{ display: 'grid', alignItems: 'center', marginTop: 'clamp(40px, 4.2cqw, 60px)' }}>
            <div>
              <h3 style={{ margin: 0, color: green, fontSize: 29, lineHeight: 1.18, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                {existingPartnersContent.leaderboardTitle}
              </h3>
              <p style={{ margin: '10px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>
                {existingPartnersContent.leaderboardBody}
              </p>
            </div>

            <div
              style={{
                position: 'relative',
                background: sageMist,
                borderRadius: 8,
                padding: 'clamp(20px, 2.4cqw, 34px) clamp(18px, 2.6cqw, 38px)',
                boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
              }}
            >
              <BorderBeam duration={11} borderRadius={8} />
              <p style={{ margin: '0 0 14px', color: darkGold, fontSize: 19, lineHeight: 1.3, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <LottieVerifiedPulse size={28} />
                <span>{existingPartnersContent.boardLabel}</span>
              </p>
              <ol style={{ margin: 0, padding: 0 }}>
                {existingPartnersContent.rows.map((row, idx) => {
                  const pctMatch = /^(\d+)(%?)$/.exec(row.score.trim())
                  return (
                    <li
                      key={row.rank}
                      className="lbr"
                      style={
                        row.top
                          ? {
                              listStyle: 'none',
                              display: 'grid',
                              alignItems: 'center',
                              background: '#F5E7BA',
                              borderRadius: 8,
                              color: green,
                              padding: '13px 14px',
                            }
                          : {
                              listStyle: 'none',
                              display: 'grid',
                              alignItems: 'center',
                              borderTop: idx === 1 ? '1px solid transparent' : '1px solid rgba(10, 61, 55, 0.16)',
                              color: green,
                              padding: '13px 14px',
                            }
                      }
                    >
                      <span style={{ fontSize: 20, lineHeight: 1.2, fontWeight: 600 }}>{row.rank}</span>
                      <span style={{ fontSize: 19, lineHeight: 1.3, fontWeight: 600 }}>{row.name}</span>
                      <span className="lbl" style={{ fontSize: 16, lineHeight: 1.35, fontWeight: 400, color: row.top ? green : grey }}>
                        {row.level}
                      </span>
                      <span style={{ fontSize: 20, lineHeight: 1.2, fontWeight: 600, textAlign: 'right' }}>
                        {pctMatch ? <NumberTicker value={Number(pctMatch[1])} suffix={pctMatch[2]} /> : row.score}
                      </span>
                    </li>
                  )
                })}
              </ol>
              <p style={{ margin: '12px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{existingPartnersContent.footnote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
