import { ArrowRight } from '@phosphor-icons/react'
import { DotPattern, NumberTicker } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { gold, green, heroGradient, tight } from '../../../../shared/theme'
import { interviewTimeContent, type TimeSegment } from './data'

function InterviewBar({ title, summary, segments }: { title: string; summary: string; segments: TimeSegment[] }) {
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 20px', alignItems: 'baseline' }}>
        <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: 24, lineHeight: 1.3, fontWeight: 600, letterSpacing: tight }}>{title}</h3>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.4, fontWeight: 600, color: gold }}>{summary}</p>
      </div>
      <div style={{ display: 'flex', gap: 3, marginTop: 14, borderRadius: 8, overflow: 'hidden' }}>
        {segments.map((seg) => (
          <div
            key={seg.label}
            style={{
              flex: `${seg.minutes} 1 0px`,
              minWidth: 0,
              background: seg.bg,
              color: seg.fg,
              padding: '21px 0',
              textAlign: 'center',
              fontSize: 20,
              lineHeight: 1.2,
              fontWeight: 600,
            }}
          >
            {seg.minutes}
          </div>
        ))}
      </div>
      <ul className="kg" style={{ margin: '14px 0 0', padding: 0, display: 'grid', gap: '7px 22px' }}>
        {segments.map((seg) => (
          <li
            key={seg.label}
            style={{
              listStyle: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              gap: 14,
              borderTop: '1px solid rgba(255, 255, 255, 0.2)',
              paddingTop: 8,
              fontSize: 17,
              lineHeight: 1.4,
              color: seg.highlighted ? '#FFFFFF' : '#C9D6D2',
              fontWeight: seg.highlighted ? 600 : 400,
            }}
          >
            <span>{seg.label}</span>
            <span style={{ whiteSpace: 'nowrap' }}>
              <NumberTicker value={seg.minutes} /> min
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function HireEmployeeInterviewTimeDesktop() {
  return (
    <section
      id="book"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: heroGradient,
        padding: '0 clamp(20px, 5cqw, 72px)',
        marginTop: 'clamp(48px, 5cqw, 72px)',
      }}
    >
      <DotPattern opacity={0.38} />
      <Reveal>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 1240, margin: '0 auto', padding: 'clamp(52px, 4.7cqw, 68px) 0' }}>
          <h2
            style={{
              margin: 0,
              color: '#FFFFFF',
              fontWeight: 600,
              letterSpacing: tight,
              fontSize: 'clamp(34px, 4.9cqw, 70px)',
              lineHeight: 1.06,
            }}
          >
            {interviewTimeContent.titleLead}
            <span style={{ color: gold, display: 'block' }}>{interviewTimeContent.titleAccent}</span>
          </h2>
          <p style={{ margin: '22px 0 0', maxWidth: 660, fontSize: 20, lineHeight: 1.6, color: '#D9E3DF' }}>{interviewTimeContent.intro}</p>

          <div style={{ display: 'grid', gap: 'clamp(40px, 4.4cqw, 62px)', marginTop: 'clamp(38px, 4.2cqw, 60px)' }}>
            <InterviewBar
              title={interviewTimeContent.regular.title}
              summary={interviewTimeContent.regular.summary}
              segments={interviewTimeContent.regular.segments}
            />
            <div>
              <InterviewBar
                title={interviewTimeContent.fare.title}
                summary={interviewTimeContent.fare.summary}
                segments={interviewTimeContent.fare.segments}
              />
              <p style={{ margin: '18px 0 0', maxWidth: 660, fontSize: 18, lineHeight: 1.6, color: '#D9E3DF' }}>
                {interviewTimeContent.fare.footnote}
              </p>
            </div>
          </div>

          <div
            className="cb"
            style={{
              display: 'grid',
              gap: '22px 60px',
              alignItems: 'center',
              marginTop: 'clamp(46px, 5cqw, 74px)',
              paddingTop: 'clamp(32px, 3.2cqw, 44px)',
              borderTop: '1px solid rgba(255, 255, 255, 0.28)',
            }}
          >
            <div>
              <p style={{ margin: 0, color: '#FFFFFF', fontSize: 'clamp(25px, 2.4cqw, 34px)', lineHeight: 1.2, fontWeight: 600, letterSpacing: tight }}>
                {interviewTimeContent.ctaHeading}
              </p>
              <p style={{ margin: '10px 0 0', fontSize: 18, lineHeight: 1.55, color: '#D9E3DF' }}>{interviewTimeContent.ctaSubtitle}</p>
            </div>
            <div>
              <a
                href={interviewTimeContent.ctaHref}
                target="_blank"
                rel="noopener"
                className="btn btn-gold fare-shimmer-btn"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'inline-block',
                  textDecoration: 'none',
                  boxSizing: 'border-box',
                  borderRadius: 8,
                  fontSize: 19,
                  lineHeight: '24px',
                  fontWeight: 600,
                  textAlign: 'center',
                  padding: '18px 32px',
                  background: `linear-gradient(135deg, ${gold} 0%, #F1D47C 100%)`,
                  color: green,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <span>{interviewTimeContent.ctaLabel}</span>
                  <ArrowRight aria-hidden="true" size={19} weight="bold" className="fare-arrow" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
