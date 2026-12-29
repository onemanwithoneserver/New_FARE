import { ArrowsClockwise, CaretLeft, CaretRight } from '@phosphor-icons/react'
import { gold, green, panel, tight } from '../../../../shared/theme'
import { areas, heading, introSlider, seeAreas, type ExperienceProps } from './data'
import { ExperienceSection, FlipCard, RequestPanel } from './parts'

const gap = 12
const edge = 'clamp(20px, 3.4cqw, 48px)'

export default function ExperienceMobile({ flips, bulkFlip, allFlipped, onFlip, onToggleAll, areaRef, slide, onSlide }: ExperienceProps) {
  const cardStep = () => ((areaRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0) + gap

  const goTo = (index: number) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    areaRef.current?.scrollTo({ left: Math.max(0, Math.min(areas.length - 1, index)) * cardStep(), behavior: reduced ? 'auto' : 'smooth' })
  }

  const arrows = [
    { label: 'Previous area', Icon: CaretLeft, target: slide - 1, atEnd: slide === 0 },
    { label: 'Next area', Icon: CaretRight, target: slide + 1, atEnd: slide === areas.length - 1 },
  ]

  return (
    <ExperienceSection>
      <div className="exp-slim">
        <div className="xhb" style={{ ...panel, background: green, borderTop: `3px solid ${gold}` }}>
          <h2 style={{ margin: 0, color: '#FFFFFF', fontWeight: 600, letterSpacing: tight, fontSize: 30, lineHeight: 1.14 }}>
            {heading.lead}
            <span style={{ color: gold }}>{heading.highlight}</span>
          </h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.48, color: '#E6DCC4', textWrap: 'pretty' }}>{introSlider}</p>
          <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ fontSize: 13.5, fontWeight: 600, color: gold, fontVariantNumeric: 'tabular-nums' }}>
              {String(slide + 1).padStart(2, '0')} / {String(areas.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onToggleAll}
              aria-pressed={allFlipped}
              style={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 999,
                border: '1px solid rgba(230,194,88,0.4)',
                background: allFlipped ? gold : 'rgba(255,255,255,0.1)',
                color: allFlipped ? green : '#FFFFFF',
                fontFamily: 'inherit',
                fontSize: 13.5,
                fontWeight: 600,
              }}
            >
              <ArrowsClockwise size={14} weight="duotone" />
              <span>{allFlipped ? 'Show summaries' : seeAreas}</span>
            </button>
          </div>
        </div>
        <ul
          ref={areaRef}
          onScroll={() => onSlide(Math.max(0, Math.min(areas.length - 1, Math.round((areaRef.current?.scrollLeft ?? 0) / cardStep()))))}
          className="slide"
          aria-label="Ten areas of Real Estate"
          style={{
            margin: `14px calc(-1 * ${edge}) 0`,
            padding: `4px ${edge} 14px`,
            scrollPadding: `0 ${edge}`,
            display: 'flex',
            gap,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
          }}
        >
          {areas.map((area, i) => (
            <li key={area.title} className="exp-sl" style={{ listStyle: 'none', minHeight: 274, display: 'grid' }}>
              <FlipCard
                area={area}
                index={i}
                flipped={!!flips[i]}
                delayMs={bulkFlip ? Math.min(i * 25, 180) : 0}
                onFlip={() => onFlip(i)}
              />
            </li>
          ))}
        </ul>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
            <div aria-hidden="true" style={{ display: 'flex', gap: 5 }}>
              {areas.map((area, i) => (
                <span key={area.title} style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 8, background: i === slide ? green : '#B9CECC', transition: 'width 0.24s cubic-bezier(0.22, 1, 0.36, 1)' }} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {arrows.map(({ label, Icon: Arrow, target, atEnd }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => goTo(target)}
                  aria-label={label}
                  style={{
                    cursor: 'pointer',
                    border: '1px solid rgba(10,61,55,0.12)',
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    color: green,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: atEnd ? 0.35 : 1,
                  }}
                >
                  <Arrow size={20} weight="bold" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <RequestPanel />
        </div>
      </div>
    </ExperienceSection>
  )
}
