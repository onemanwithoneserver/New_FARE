import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, tight, wrap } from '../../../../shared/theme'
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
                  borderRadius: '12px 12px 0 0',
                  padding: '24px 24px 26px',
                  boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)',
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
                background: '#F0F5F2',
                borderRadius: 16,
                padding: 'clamp(20px, 2.4cqw, 34px) clamp(18px, 2.6cqw, 38px)',
                boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.12)',
              }}
            >
              <p style={{ margin: '0 0 14px', color: darkGold, fontSize: 19, lineHeight: 1.3, fontWeight: 600 }}>
                {existingPartnersContent.boardLabel}
              </p>
              <ol style={{ margin: 0, padding: 0 }}>
                {existingPartnersContent.rows.map((row, idx) => (
                  <li
                    key={row.rank}
                    className="lbr"
                    style={
                      row.top
                        ? {
                            listStyle: 'none',
                            display: 'grid',
                            alignItems: 'center',
                            background: '#F3E3B0',
                            borderRadius: 10,
                            color: green,
                            padding: '13px 14px',
                          }
                        : {
                            listStyle: 'none',
                            display: 'grid',
                            alignItems: 'center',
                            borderTop: idx === 1 ? '1px solid transparent' : '1px solid rgba(11, 59, 54, 0.18)',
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
                    <span style={{ fontSize: 20, lineHeight: 1.2, fontWeight: 600, textAlign: 'right' }}>{row.score}</span>
                  </li>
                ))}
              </ol>
              <p style={{ margin: '12px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{existingPartnersContent.footnote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
