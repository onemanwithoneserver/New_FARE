import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, tight, wrap } from '../../../../shared/theme'
import { gapContent } from './data'

export default function ImproveTeamGapDesktop() {
  return (
    <section
      id="gap"
      style={{
        background: '#F0F5F2',
        marginTop: 'clamp(56px, 5.6cqw, 80px)',
        padding: 'clamp(56px, 5.6cqw, 80px) clamp(20px, 3.4cqw, 48px)',
        boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.12)',
      }}
    >
      <div style={wrap}>
        <Reveal>
          <div className="tgg" style={{ display: 'grid', alignItems: 'center' }}>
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
                {gapContent.titleLead}
                <span style={{ display: 'block', color: '#1F7A70' }}>{gapContent.titleAccent}</span>
              </h2>
              <p style={{ margin: '16px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{gapContent.intro}</p>
            </div>

            <div>
              <div
                className="tgr tgh"
                aria-hidden="true"
                style={{
                  display: 'grid',
                  padding: '0 0 10px',
                  borderBottom: '1px solid rgba(11, 59, 54, 0.18)',
                  fontSize: 17,
                  lineHeight: 1.4,
                  fontWeight: 600,
                  color: darkGold,
                }}
              >
                {gapContent.headers.map((header) => (
                  <span key={header}>{header}</span>
                ))}
              </div>

              <ul style={{ margin: 0, padding: 0 }}>
                {gapContent.rows.map((row, idx) => (
                  <li
                    key={row.name}
                    className="tgr"
                    style={{
                      listStyle: 'none',
                      display: 'grid',
                      alignItems: 'center',
                      borderTop: idx === 0 ? '1px solid transparent' : '1px solid rgba(11, 59, 54, 0.18)',
                      padding: '15px 0',
                      color: green,
                    }}
                  >
                    <span>
                      <strong style={{ display: 'block', fontSize: 20, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight }}>{row.name}</strong>
                      <span style={{ display: 'block', marginTop: 2, fontSize: 16, lineHeight: 1.4, color: grey }}>{row.role}</span>
                    </span>
                    <span className="tgc" style={{ fontSize: 17, lineHeight: 1.4, color: grey }}>
                      <span className="tgl" style={{ display: 'none', fontSize: 15, fontWeight: 600, color: darkGold }}>
                        Pattern
                      </span>
                      {row.pattern}
                    </span>
                    <span className="tgc" style={{ fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>
                      <span className="tgl" style={{ display: 'none', fontSize: 15, fontWeight: 600, color: darkGold }}>
                        Reason
                      </span>
                      <span>{row.reason}</span>
                    </span>
                    <span
                      className="tgn"
                      style={{
                        background: '#F3E3B0',
                        color: green,
                        borderRadius: 10,
                        padding: '9px 14px',
                        fontSize: 17,
                        lineHeight: 1.4,
                        fontWeight: 600,
                        width: 'fit-content',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.fix}
                    </span>
                  </li>
                ))}
              </ul>

              <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{gapContent.footnote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
