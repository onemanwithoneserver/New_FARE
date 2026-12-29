import { gold, green, panel, tight } from '../shared/theme'
import { Icon } from '../shared/ui'
import { areas, heading, introSlider, type ExperienceProps } from './data'
import { ExperienceSection, FlipCard, RequestPanel } from './parts'

const gap = 12
const edge = 'clamp(20px, 3.4cqw, 48px)'

export default function ExperienceMobile({ flips, onFlip, areaRef, slide, onSlide }: ExperienceProps) {
  const cardStep = () => ((areaRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0) + gap

  const goTo = (index: number) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    areaRef.current?.scrollTo({ left: Math.max(0, Math.min(areas.length - 1, index)) * cardStep(), behavior: reduced ? 'auto' : 'smooth' })
  }

  const arrows = [
    { label: 'Previous area', path: 'M15 5l-7 7 7 7', target: slide - 1, atEnd: slide === 0 },
    { label: 'Next area', path: 'M9 5l7 7-7 7', target: slide + 1, atEnd: slide === areas.length - 1 },
  ]

  return (
    <ExperienceSection>
      <div className="xslim">
        <div className="xhb" style={{ ...panel, background: green }}>
          <h2 style={{ margin: 0, color: '#FFFFFF', fontWeight: 600, letterSpacing: tight, fontSize: 31, lineHeight: 1.12 }}>
            {heading.lead}
            <span style={{ color: gold }}>{heading.highlight}</span>
          </h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.45, color: '#E6DCC4', textWrap: 'pretty' }}>{introSlider}</p>
        </div>
        <ul
          ref={areaRef}
          onScroll={() => onSlide(Math.max(0, Math.min(areas.length - 1, Math.round((areaRef.current?.scrollLeft ?? 0) / cardStep()))))}
          className="slide"
          aria-label="Ten areas of Real Estate"
          style={{
            margin: `12px calc(-1 * ${edge}) 0`,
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
            <li key={area.title} className="xsl" style={{ listStyle: 'none', minHeight: 262, display: 'grid' }}>
              <FlipCard area={area} flipped={!!flips[i]} onFlip={() => onFlip(i)} darkBack />
            </li>
          ))}
        </ul>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
            <div aria-hidden="true" style={{ display: 'flex', gap: 5 }}>
              {areas.map((area, i) => (
                <span key={area.title} style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 9, background: i === slide ? green : '#B9CECC', transition: 'width .2s' }} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {arrows.map(({ label, path, target, atEnd }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => goTo(target)}
                  aria-label={label}
                  style={{
                    cursor: 'pointer',
                    border: 0,
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    color: green,
                    boxShadow: 'inset 0 0 0 1px rgba(11,59,54,.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: atEnd ? 0.35 : 1,
                  }}
                >
                  <Icon size={20} strokeWidth={2.2}>
                    <path d={path} />
                  </Icon>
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
