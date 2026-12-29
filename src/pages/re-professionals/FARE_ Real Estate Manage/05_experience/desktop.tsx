import { ArrowsClockwise } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, h2, lead } from '../../../../shared/theme'
import { areas, heading, introGrid, seeAreas, type ExperienceProps } from './data'
import { ExperienceSection, FlipCard, RequestPanel } from './parts'

export default function ExperienceDesktop({ flips, bulkFlip, allFlipped, onFlip, onToggleAll, areaRef }: ExperienceProps) {
  return (
    <ExperienceSection>
      <Reveal>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '16px 28px',
          }}
        >
          <div style={{ maxWidth: 660 }}>
            <h2 style={h2}>
              {heading.lead}
              <span style={{ color: '#1F7A70' }}>{heading.highlight}</span>
            </h2>
            <p style={lead}>{introGrid}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="exp-toggle-all"
              onClick={onToggleAll}
              aria-pressed={allFlipped}
              style={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                borderRadius: 999,
                border: allFlipped ? `1px solid ${green}` : '1px solid rgba(10,61,55,0.16)',
                background: allFlipped ? green : '#FFFFFF',
                color: allFlipped ? '#FFFFFF' : green,
                fontFamily: 'inherit',
                fontSize: 14.5,
                lineHeight: 1.3,
                fontWeight: 600,
              }}
            >
              <ArrowsClockwise
                aria-hidden="true"
                size={15}
                weight="duotone"
                style={{
                  color: allFlipped ? gold : darkGold,
                  transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: allFlipped ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              />
              <span>{allFlipped ? 'Show summaries' : seeAreas}</span>
            </button>
          </div>
        </div>
      </Reveal>

      <ul ref={areaRef} className="exp-grid" style={{ margin: 'clamp(28px, 2.8cqw, 40px) 0 0', padding: 0 }}>
        {areas.map((area, i) => (
          <li key={area.title} style={{ listStyle: 'none', display: 'grid', minHeight: 248 }}>
            <Reveal delay={Math.min(i * 0.03, 0.24)} y={14} style={{ display: 'grid', height: '100%' }}>
              <FlipCard
                area={area}
                index={i}
                flipped={!!flips[i]}
                delayMs={bulkFlip ? Math.min(i * 32, 250) : 0}
                onFlip={() => onFlip(i)}
              />
            </Reveal>
          </li>
        ))}
        <li className="exp-req-item" style={{ listStyle: 'none', minHeight: 248 }}>
          <Reveal delay={0.22} y={14} style={{ display: 'grid', height: '100%' }}>
            <RequestPanel wide />
          </Reveal>
        </li>
      </ul>
    </ExperienceSection>
  )
}
