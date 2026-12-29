import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { gold, green, panel, tight } from '../../../shared/theme'
import { categoriesHeading, categoriesIntroSlider, trainerCategories, type CategoriesProps } from './data'
import { CategoriesSection, SegmentsBar, TrainerFlipCard, TrainerRequestPanel } from './parts'

const gap = 12
const edge = 'clamp(20px, 3.4cqw, 48px)'

export default function TrainersCategoriesMobile({ flips, onFlip, areaRef, slide, onSlide }: CategoriesProps) {
  const cardStep = () => ((areaRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0) + gap

  const goTo = (index: number) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    areaRef.current?.scrollTo({
      left: Math.max(0, Math.min(trainerCategories.length - 1, index)) * cardStep(),
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  const arrows = [
    { label: 'Previous category', Icon: CaretLeft, target: slide - 1, atEnd: slide === 0 },
    { label: 'Next category', Icon: CaretRight, target: slide + 1, atEnd: slide === trainerCategories.length - 1 },
  ]

  return (
    <CategoriesSection>
      <Reveal>
        <div className="xslim">
        <div className="xhb" style={{ ...panel, borderRadius: 8, background: green }}>
          <h2 style={{ margin: 0, color: '#FFFFFF', fontWeight: 600, letterSpacing: tight, fontSize: 31, lineHeight: 1.12, textWrap: 'balance' }}>
            {categoriesHeading.lead}
            <span style={{ color: gold }}>{categoriesHeading.highlight}</span>
          </h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.45, color: '#E6DCC4', textWrap: 'pretty' }}>{categoriesIntroSlider}</p>
        </div>
        <ul
          ref={areaRef}
          onScroll={() => onSlide(Math.max(0, Math.min(trainerCategories.length - 1, Math.round((areaRef.current?.scrollLeft ?? 0) / cardStep()))))}
          className="slide"
          aria-label="Trainer categories"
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
          {trainerCategories.map((category, i) => (
            <li key={category.title} className="xsl" style={{ listStyle: 'none', minHeight: 262, display: 'grid' }}>
              <TrainerFlipCard category={category} flipped={!!flips[i]} onFlip={() => onFlip(i)} darkBack />
            </li>
          ))}
        </ul>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
            <div aria-hidden="true" style={{ display: 'flex', gap: 5 }}>
              {trainerCategories.map((category, i) => (
                <span
                  key={category.title}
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
              {arrows.map(({ label, Icon: Arrow, target, atEnd }) => (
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
                    boxShadow: '0 8px 20px -10px rgba(6,38,34,0.2)',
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
          <TrainerRequestPanel />
        </div>
      </div>
      <SegmentsBar />
      </Reveal>
    </CategoriesSection>
  )
}
