import { Reveal } from '../../../shared/motion'
import { green, grey, panel, tight } from '../../../shared/theme'
import { categoriesHeading, categoriesIntroGrid, trainerCategories, type CategoriesProps } from './data'
import { CategoriesSection, SegmentsBar, TrainerFlipCard, TrainerRequestPanel } from './parts'

export default function TrainersCategoriesDesktop({ flips, onFlip, areaRef }: CategoriesProps) {
  return (
    <CategoriesSection>
      <Reveal>
        <ul ref={areaRef} className="xwide" style={{ margin: 0, padding: 0, gap: 12 }}>
          <li style={{ listStyle: 'none', display: 'grid' }}>
            <div
              className="xhb"
              style={{
                ...panel,
                borderRadius: 14,
                background: '#F0F5F2',
                boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.12)',
              }}
            >
              <h2
                style={{
                  margin: 0,
                  color: green,
                  fontWeight: 600,
                  letterSpacing: tight,
                  fontSize: 23,
                  lineHeight: 1.12,
                  textWrap: 'balance',
                }}
              >
                {categoriesHeading.lead}
                <span style={{ color: '#1F7A70' }}>{categoriesHeading.highlight}</span>
              </h2>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.45, color: grey, textWrap: 'pretty' }}>{categoriesIntroGrid}</p>
            </div>
          </li>
          {trainerCategories.map((category, i) => (
            <li key={category.title} style={{ listStyle: 'none', display: 'grid', minHeight: 252 }}>
              <TrainerFlipCard category={category} flipped={!!flips[i]} onFlip={() => onFlip(i)} />
            </li>
          ))}
          <li style={{ listStyle: 'none', display: 'grid' }}>
            <TrainerRequestPanel />
          </li>
        </ul>
        <SegmentsBar />
      </Reveal>
    </CategoriesSection>
  )
}
