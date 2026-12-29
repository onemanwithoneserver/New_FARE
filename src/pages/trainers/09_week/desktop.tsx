import { ArrowRight } from 'lucide-react'
import { Fragment } from 'react'
import { Reveal } from '../../../shared/motion'
import { gold, green, grey, sectionStyle, tight, wrap } from '../../../shared/theme'
import { getWeekStatusMessage, weekBands, weekContent, weekDays, weekRows, type BandKey, type WeekProps } from './data'

const bandColors: Record<BandKey, string> = {
  peak: '#F3E3B0',
  nonPeak: '#5BB7AD',
  off: '#0B3B36',
}

export default function TrainersWeekDesktop({ active, onToggle }: WeekProps) {
  const statusText = getWeekStatusMessage(active)

  return (
    <section id="book" style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <Reveal>
        <div
          style={{
            ...wrap,
            background: green,
            boxShadow: `inset 0 4px 0 ${gold}`,
            borderRadius: 16,
            padding: 'clamp(32px, 3.6cqw, 54px) clamp(16px, 4cqw, 56px)',
          }}
        >
          <div style={{ maxWidth: 860, marginBottom: 28 }}>
            <p style={{ margin: '0 0 8px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: gold }}>{weekContent.eyebrow}</p>
            <h2
              style={{
                margin: 0,
                color: '#FFFFFF',
                fontWeight: 600,
                letterSpacing: tight,
                fontSize: 'clamp(28px, 2.9cqw, 42px)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              {weekContent.titleLead}
              <span style={{ color: gold }}>{weekContent.titleAccent}</span>
            </h2>
          </div>

          <div className="wkg" style={{ display: 'grid', gap: '24px 44px', alignItems: 'center' }}>
            <div>
              <p style={{ margin: '0 0 12px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: '#E6DCC4' }}>
                {weekContent.tapPrompt}
              </p>
              <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 10 }}>
                {weekBands.map((band) => {
                  const isSelected = active[band.key]
                  return (
                    <li key={band.key} style={{ listStyle: 'none' }}>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onToggle(band.key)}
                        style={{
                          cursor: 'pointer',
                          font: 'inherit',
                          textAlign: 'left',
                          width: '100%',
                          border: 0,
                          borderRadius: 12,
                          padding: '16px 18px 17px',
                          background: isSelected ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.05)',
                          boxShadow: isSelected ? 'inset 0 0 0 1px rgba(227,195,90,0.45)' : 'inset 0 0 0 1px rgba(255,255,255,0.08)',
                          color: '#FFFFFF',
                          display: 'flex',
                          gap: 14,
                          transition: 'background 0.2s, box-shadow 0.2s',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            flex: 'none',
                            width: 18,
                            height: 18,
                            marginTop: 4,
                            borderRadius: 5,
                            background: band.swatch,
                            boxShadow: band.key === 'off' ? 'inset 0 0 0 1.5px rgba(255,255,255,0.45)' : 'none',
                          }}
                        />
                        <span>
                          <strong style={{ display: 'block', fontSize: 20, lineHeight: 1.3, fontWeight: 600, letterSpacing: tight }}>
                            {band.title}
                          </strong>
                          <span style={{ display: 'block', fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: gold }}>
                            {band.subtitle}
                          </span>
                          <span style={{ display: 'block', marginTop: 5, fontSize: 16, lineHeight: 1.45, color: '#E6DCC4' }}>
                            {band.description}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 16,
                padding: '22px clamp(14px, 2cqw, 26px) 24px',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: 21, lineHeight: 1.3, fontWeight: 600, letterSpacing: tight, color: green }}>
                  {weekContent.cardTitle}
                </h3>
                <span
                  style={{
                    borderRadius: 999,
                    background: '#F6F2E9',
                    color: green,
                    fontSize: 15,
                    lineHeight: 1.3,
                    fontWeight: 600,
                    padding: '4px 11px',
                  }}
                >
                  {weekContent.badge}
                </span>
              </div>

              <div className="wkc" role="img" aria-label={weekContent.gridAriaLabel} style={{ display: 'grid', gap: 6 }}>
                <span />
                {weekDays.map((day) => (
                  <span key={day} style={{ textAlign: 'center', fontSize: 15, lineHeight: 1.3, fontWeight: 600, color: green }}>
                    {day}
                  </span>
                ))}
                {weekRows.map((row) => (
                  <Fragment key={row.label}>
                    <span className="wkr" style={{ alignSelf: 'center', fontSize: 15, lineHeight: 1.2, fontWeight: 600, color: grey }}>
                      {row.label}
                    </span>
                    {row.slots.map((slotBand, idx) => (
                      <span
                        key={`${row.label}-${weekDays[idx]}`}
                        style={{
                          height: 'clamp(38px, 4cqw, 54px)',
                          borderRadius: 8,
                          background: active[slotBand] ? bandColors[slotBand] : '#F2EDE1',
                          transition: 'background 0.45s',
                        }}
                      />
                    ))}
                  </Fragment>
                ))}
              </div>

              <p
                aria-live="polite"
                style={{
                  margin: '18px 0 0',
                  minHeight: 28,
                  fontSize: 19,
                  lineHeight: 1.4,
                  fontWeight: 600,
                  letterSpacing: tight,
                  color: green,
                }}
              >
                <span>{statusText}</span>
              </p>
            </div>
          </div>

          <div
            style={{
              marginTop: 30,
              paddingTop: 28,
              borderTop: '1px solid rgba(255, 255, 255, 0.2)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px 40px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ flex: '1 1 380px' }}>
              <p
                style={{
                  margin: 0,
                  color: '#FFFFFF',
                  fontWeight: 600,
                  letterSpacing: tight,
                  fontSize: 'clamp(25px, 2.6cqw, 36px)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                {weekContent.ctaHeading}
              </p>
              <p style={{ margin: '10px 0 0', fontSize: 17, lineHeight: 1.5, color: '#E6DCC4' }}>{weekContent.ctaNote}</p>
            </div>
            <div>
              <a
                href={weekContent.ctaHref}
                target="_blank"
                rel="noopener"
                className="btn"
                style={{
                  display: 'inline-block',
                  textDecoration: 'none',
                  boxSizing: 'border-box',
                  borderRadius: 10,
                  fontSize: 19,
                  lineHeight: '24px',
                  fontWeight: 600,
                  textAlign: 'center',
                  padding: '18px 32px',
                  background: gold,
                  color: green,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <span>{weekContent.ctaLabel}</span>
                  <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
