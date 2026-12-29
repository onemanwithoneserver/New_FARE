import { CaretLeft, CaretRight, Check, Pause, Play } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { hiringProblems, problemsHeader, type ProblemsProps } from './data'
import { ProblemGraphic } from './desktop'

const gap = 12
const edge = 'clamp(20px, 3.4cqw, 48px)'

export default function HireEmployeeProblemsMobile({ slide, onSlide, paused, onTogglePause, trackRef }: ProblemsProps) {
  const step = () => ((trackRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 286) + gap

  const goTo = (index: number) => {
    const next = Math.max(0, Math.min(hiringProblems.length - 1, index))
    onSlide(next)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    trackRef.current?.scrollTo({ left: next * step(), behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section id="stuck" className="probwrap" style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <div style={wrap}>
        <Reveal>
        <div style={{ marginBottom: 22 }}>
          <h2 style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 30, lineHeight: 1.1, textWrap: 'balance' }}>
            {problemsHeader.title}
          </h2>
          <p style={{ margin: '10px 0 0', fontSize: 18, lineHeight: 1.5, color: grey, textWrap: 'pretty' }}>{problemsHeader.subtitle}</p>
        </div>

        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label="Hiring problems"
          className="slide"
          onScroll={() => onSlide(Math.max(0, Math.min(hiringProblems.length - 1, Math.round((trackRef.current?.scrollLeft ?? 0) / step()))))}
          style={{
            margin: `0 calc(-1 * ${edge})`,
            padding: `4px ${edge} 14px`,
            scrollPadding: `0 ${edge}`,
            display: 'flex',
            gap,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
          }}
        >
          {hiringProblems.map((problem) => (
            <li
              key={problem.id}
              style={{
                flex: '1 0 286px',
                scrollSnapAlign: 'center',
                boxSizing: 'border-box',
                listStyle: 'none',
                background: '#FFFFFF',
                borderRadius: 8,
                boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                overflow: 'hidden',
              }}
            >
              <div aria-hidden="true" style={{ height: 4, background: 'linear-gradient(90deg, #E6C258 0%, #F1E2B0 60%, #FFFFFF 100%)' }} />
              <div style={{ padding: 22 }}>
                <div style={{ color: green }}>
                  <ProblemGraphic id={problem.id} large />
                </div>
                <h3 style={{ margin: '16px 0 14px', fontWeight: 600, letterSpacing: tight, fontSize: 21, lineHeight: 1.28, color: green }}>
                  {problem.title}
                </h3>
                <p
                  style={{
                    margin: '0 0 16px',
                    background: '#F4F0E5',
                    borderRadius: 8,
                    padding: 18,
                    minHeight: 112,
                    boxSizing: 'border-box',
                    fontSize: 20,
                    lineHeight: 1.35,
                    fontWeight: 600,
                    color: green,
                    textWrap: 'balance',
                  }}
                >
                  {problem.quote}
                </p>
                <p style={{ margin: 0, display: 'flex', gap: 9, alignItems: 'center', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>
                  <Check aria-hidden="true" size={19} weight="bold" style={{ flex: 'none', display: 'block' }} />
                  <span>{problem.help.charAt(0).toUpperCase() + problem.help.slice(1)}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
          <div aria-hidden="true" style={{ display: 'flex', gap: 7 }}>
            {hiringProblems.map((p, i) => (
              <span
                key={p.id}
                style={{
                  width: i === slide ? 24 : 8,
                  height: 8,
                  borderRadius: 8,
                  background: i === slide ? green : '#B9CECC',
                  transition: 'width 0.2s',
                }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              onClick={onTogglePause}
              aria-label={paused ? 'Play slides' : 'Pause slides'}
              style={{
                cursor: 'pointer',
                border: 0,
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: '#FFFFFF',
                color: green,
                boxShadow: '0 8px 20px -10px rgba(6,38,34,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {paused ? <Play size={19} weight="bold" /> : <Pause size={19} weight="bold" />}
            </button>
            <button
              type="button"
              onClick={() => goTo(slide - 1)}
              aria-label="Previous problem"
              style={{
                cursor: 'pointer',
                border: 0,
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: '#FFFFFF',
                color: green,
                boxShadow: '0 8px 20px -10px rgba(6,38,34,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: slide === 0 ? 0.35 : 1,
              }}
            >
              <CaretLeft size={20} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => goTo(slide + 1)}
              aria-label="Next problem"
              style={{
                cursor: 'pointer',
                border: 0,
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: '#FFFFFF',
                color: green,
                boxShadow: '0 8px 20px -10px rgba(6,38,34,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: slide === hiringProblems.length - 1 ? 0.35 : 1,
              }}
            >
              <CaretRight size={20} weight="bold" />
            </button>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}
