import { darkGold, gold, green, grey, line, ring, tight } from '../shared/theme'
import { stages, type LostProps } from './data'
import { LostSection } from './parts'

const dot = { width: 19, height: 19, borderRadius: '50%' }

export default function LostCustomerDesktop({ stage, onStage }: LostProps) {
  const active = stages[stage]
  return (
    <LostSection>
      <div className="zpw" style={{ display: 'grid', marginTop: 'clamp(26px, 2.8cqw, 40px)' }}>
        <ul aria-label="Sales stages" style={{ margin: 0, padding: 0, borderBottom: line(0.22) }}>
          {stages.map(({ name }, i) => (
            <li key={name} style={{ listStyle: 'none' }}>
              <button
                type="button"
                className="zt"
                onClick={() => onStage(i)}
                aria-pressed={stage === i}
                style={{
                  font: 'inherit',
                  cursor: 'pointer',
                  border: 0,
                  borderTop: line(0.22),
                  background: stage === i ? gold : 'transparent',
                  color: green,
                  width: '100%',
                  textAlign: 'left',
                  padding: '13px 18px',
                  fontSize: 'clamp(19px, 1.55cqw, 22px)',
                  lineHeight: 1.28,
                  fontWeight: 600,
                  letterSpacing: tight,
                }}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
        <div
          aria-live="polite"
          style={{ background: '#F0F5F2', borderRadius: 16, padding: 'clamp(30px, 4cqw, 58px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', boxSizing: 'border-box', boxShadow: ring(0.12) }}
        >
          <p style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 'clamp(27px, 3.35cqw, 48px)', lineHeight: 1.08, textWrap: 'balance' }}>
            {active.quote}
          </p>
          <div style={{ marginTop: 34 }}>
            <span aria-hidden="true" style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
              {Array.from({ length: active.talking }, (_, i) => (
                <span key={`talking-${i}`} style={{ ...dot, background: green }} />
              ))}
              {Array.from({ length: active.lost }, (_, i) => (
                <span key={`lost-${i}`} style={{ ...dot, boxSizing: 'border-box', border: `3px solid ${gold}` }} />
              ))}
            </span>
            <p style={{ margin: '14px 0 0', fontSize: 18, lineHeight: 1.45, color: grey }}>
              {active.talking} still talking to you. <span style={{ color: darkGold, fontWeight: 600 }}>{active.lost} lost at this stage.</span>
            </p>
          </div>
        </div>
      </div>
    </LostSection>
  )
}
