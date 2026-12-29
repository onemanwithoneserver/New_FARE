import { Reveal } from '../../../../shared/motion'
import { green, grey, panel, tight } from '../../../../shared/theme'
import { areas, heading, introGrid, type ExperienceProps } from './data'
import { ExperienceSection, FlipCard, RequestPanel } from './parts'

export default function ExperienceDesktop({ flips, onFlip, areaRef }: ExperienceProps) {
  return (
    <ExperienceSection>
      <Reveal>
        <ul ref={areaRef} className="xwide" style={{ margin: 0, padding: 0, gap: 12 }}>
          <li style={{ listStyle: 'none', display: 'grid' }}>
            <div className="xhb" style={{ ...panel, background: '#EBF3F0', boxShadow: '0 12px 28px -20px rgba(6,38,34,0.14)' }}>
              <h2 style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 26, lineHeight: 1.15 }}>
                {heading.lead}
                <span style={{ color: '#1F7A70' }}>{heading.highlight}</span>
              </h2>
              <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.48, color: grey, textWrap: 'pretty' }}>{introGrid}</p>
            </div>
          </li>
          {areas.map((area, i) => (
            <li key={area.title} style={{ listStyle: 'none', display: 'grid', minHeight: 264 }}>
              <FlipCard area={area} flipped={!!flips[i]} onFlip={() => onFlip(i)} />
            </li>
          ))}
          <li style={{ listStyle: 'none', display: 'grid' }}>
            <RequestPanel />
          </li>
        </ul>
      </Reveal>
    </ExperienceSection>
  )
}
