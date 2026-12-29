import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { hiringProblems, problemsHeader, type HiringProblemId, type ProblemsProps } from './data'

export function ProblemGraphic({ id, large = false }: { id: HiringProblemId; large?: boolean }) {
  const h = large ? 62 : 58
  if (id === 'few') {
    const w = large ? 99 : 93
    return (
      <svg aria-hidden="true" viewBox="0 0 96 60" width={w} height={h} style={{ display: 'block' }}>
        {[12, 30, 48, 66, 84].map((cx) => (
          <circle key={`r1-${cx}`} cx={cx} cy="12" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />
        ))}
        {[12, 30, 48, 66, 84].map((cx) => (
          <circle key={`r2-${cx}`} cx={cx} cy="30" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />
        ))}
        <circle cx="12" cy="48" r="6.2" fill="currentColor" />
        <circle cx="30" cy="48" r="6.2" fill="currentColor" />
        {[48, 66, 84].map((cx) => (
          <circle key={`r3-${cx}`} cx={cx} cy="48" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />
        ))}
      </svg>
    )
  }

  const w = large ? 81 : 75
  if (id === 'wrong') {
    return (
      <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} style={{ display: 'block' }}>
        <rect x="8" y="10" width="26" height="26" rx="4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="56" cy="36" r="14" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M38 23h6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="2 5" />
      </svg>
    )
  }
  if (id === 'noshows') {
    return (
      <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} style={{ display: 'block' }}>
        <rect x="12" y="12" width="54" height="40" rx="5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M12 24h54M26 6v10M52 6v10" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M32 33l14 12M46 33L32 45" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    )
  }
  if (id === 'paper') {
    return (
      <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} style={{ display: 'block' }}>
        <path d="M20 6h28l12 12v36H20z" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M48 6v12h12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path
          d="M39 23l3.5 7 7.5 1-5.5 5 1.5 7.5-7-3.8-7 3.8 1.5-7.5-5.5-5 7.5-1z"
          stroke="#D1A62B"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    )
  }
  if (id === 'interview') {
    return (
      <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} style={{ display: 'block' }}>
        <path d="M10 10h40v26H28l-10 9v-9h-8z" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M20 20h20M20 27h12" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M60 24v24M54 42l6 7 6-7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} style={{ display: 'block' }}>
      <path d="M14 8h30v44H14z" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M50 30h20M62 22l9 8-9 8" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="37" cy="31" r="2.2" fill="currentColor" />
    </svg>
  )
}

export default function HireEmployeeProblemsDesktop({ selected, onSelect }: ProblemsProps) {
  const active = hiringProblems[selected] ?? hiringProblems[0]
  const helpDisplay = active.id === 'few' ? `${problemsHeader.helpPrefix}${active.help}` : `${problemsHeader.helpPrefix}${active.help.charAt(0).toLowerCase()}${active.help.slice(1)}`

  return (
    <section id="stuck" className="probwrap" style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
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
                {problemsHeader.title}
              </h2>
              <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{problemsHeader.subtitle}</p>
            </div>
          </div>

          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 8,
              boxShadow: '0 14px 34px -22px rgba(6,38,34,0.14)',
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            <div aria-hidden="true" style={{ height: 4, background: 'linear-gradient(90deg, #E6C258 0%, #F1E2B0 60%, #FFFFFF 100%)' }} />
            <div style={{ padding: 'clamp(20px, 2.6cqw, 34px)' }}>
              <h3 style={{ margin: '0 0 18px', fontWeight: 600, letterSpacing: tight, fontSize: 20, lineHeight: 1.28, color: '#1D1D1F' }}>
                {problemsHeader.tapPrompt}
              </h3>
              <div role="group" aria-label="Hiring problems" className="six" style={{ display: 'grid', gap: 10 }}>
                {hiringProblems.map((problem, i) => {
                  const isActive = i === selected
                  return (
                    <button
                      key={problem.id}
                      type="button"
                      className="prob-tab"
                      aria-pressed={isActive}
                      onClick={() => onSelect(i)}
                      style={{
                        font: 'inherit',
                        cursor: 'pointer',
                        border: 0,
                        borderRadius: 8,
                        padding: '20px 8px 16px',
                        background: isActive ? green : '#F8F5EC',
                        color: isActive ? '#FFFFFF' : green,
                        boxShadow: isActive ? '0 12px 26px -14px rgba(6,38,34,0.34)' : 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 14,
                        transition: 'background 0.2s, color 0.2s',
                      }}
                    >
                      <ProblemGraphic id={problem.id} />
                      <span style={{ fontSize: 'clamp(14.5px, 1.15cqw, 16.5px)', lineHeight: 1.3, fontWeight: 600, textAlign: 'center' }}>
                        {problem.title}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div
                aria-live="polite"
                style={{
                  marginTop: 16,
                  background: '#F4F0E5',
                  borderRadius: 8,
                  padding: 'clamp(22px, 2.6cqw, 34px)',
                  minHeight: 150,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'grid', gap: 14 }}>
                  <p
                    style={{
                      margin: 0,
                      color: green,
                      fontWeight: 600,
                      letterSpacing: tight,
                      fontSize: 'clamp(25px, 2.6cqw, 36px)',
                      lineHeight: 1.08,
                      textWrap: 'balance',
                    }}
                  >
                    {active.quote}
                  </p>
                  <p style={{ margin: 0, display: 'flex', gap: 9, alignItems: 'center', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>
                    <Check aria-hidden="true" size={19} weight="bold" style={{ flex: 'none', display: 'block' }} />
                    <span>{helpDisplay}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
