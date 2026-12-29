import type { CSSProperties, ReactNode } from 'react'
import { darkGold, gold, green, grey, panel, ring, sectionStyle, tight, wrap } from '../shared/theme'
import { Icon } from '../shared/ui'
import { request, seeAreas, type Area } from './data'

export function ExperienceSection({ children }: { children: ReactNode }) {
  return (
    <section id="experience" style={{ ...sectionStyle, overflow: 'hidden' }}>
      <div style={wrap}>{children}</div>
    </section>
  )
}

const face: CSSProperties = {
  gridArea: '1 / 1',
  boxSizing: 'border-box',
  borderRadius: 14,
  padding: '20px 18px 18px',
  display: 'flex',
  flexDirection: 'column',
  backfaceVisibility: 'hidden',
  textAlign: 'left',
}

interface FlipCardProps {
  area: Area
  flipped: boolean
  onFlip: () => void
  darkBack?: boolean
}

export function FlipCard({ area, flipped, onFlip, darkBack }: FlipCardProps) {
  return (
    <button
      type="button"
      className="fcard"
      onClick={onFlip}
      aria-expanded={flipped}
      style={{ font: 'inherit', color: 'inherit', cursor: 'pointer', border: 0, background: 'transparent', padding: 0, width: '100%', height: '100%', display: 'grid', perspective: '1100px' }}
    >
      <span className="fin" style={{ display: 'grid', transformStyle: 'preserve-3d', transform: `rotateY(${flipped ? 180 : 0}deg)` }}>
        <span style={{ ...face, background: area.background, boxShadow: ring(0.09) }}>
          <strong style={{ fontSize: 21, lineHeight: 1.25, fontWeight: 600, letterSpacing: tight, color: green }}>{area.title}</strong>
          <span style={{ margin: '6px 0 16px', fontSize: 16, lineHeight: 1.42, color: grey, textWrap: 'pretty' }}>{area.summary}</span>
          <span style={{ marginTop: 'auto', display: 'flex', gap: 7, alignItems: 'center', fontSize: 15, lineHeight: 1.3, fontWeight: 600, color: darkGold }}>
            <Icon size={16} strokeWidth={2} stroke={darkGold}>
              <path d="m17 2 4 4-4 4" />
              <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
              <path d="m7 22-4-4 4-4" />
              <path d="M21 13v1a4 4 0 0 1-4 4H3" />
            </Icon>
            {seeAreas}
          </span>
        </span>
        <span
          aria-hidden={!flipped}
          style={{
            ...face,
            transform: 'rotateY(180deg)',
            ...(darkBack ? { background: green, color: '#FFFFFF' } : { background: '#F0F5F2', color: green, boxShadow: ring(0.12) }),
          }}
        >
          <strong style={{ fontSize: 17, lineHeight: 1.25, fontWeight: 600, letterSpacing: tight, color: darkBack ? gold : darkGold }}>{area.title}</strong>
          <span style={{ marginTop: 12, display: 'grid', gap: 7, alignContent: 'start' }}>
            {area.topics.map((topic) => (
              <span key={topic} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 16, lineHeight: 1.3, fontWeight: 600 }}>
                <span style={{ flex: 'none', width: 6, height: 6, marginTop: 7, borderRadius: '50%', background: gold }} />
                {topic}
              </span>
            ))}
          </span>
        </span>
      </span>
    </button>
  )
}

export function RequestPanel() {
  return (
    <div className="xrb" style={{ ...panel, background: '#FAF6EC', boxShadow: 'inset 0 4px 0 #E3C35A, inset 0 0 0 1px #ECD9A8' }}>
      <div>
        <h3 style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 23, lineHeight: 1.18 }}>{request.title}</h3>
        <p style={{ margin: '8px 0 0', fontSize: 16, lineHeight: 1.45, color: grey }}>{request.text}</p>
      </div>
      <a
        href={request.href}
        target="_blank"
        rel="noopener"
        style={{ display: 'flex', gap: 9, alignItems: 'center', justifyContent: 'center', textDecoration: 'none', borderRadius: 10, background: green, color: '#FFFFFF', fontSize: 17, lineHeight: '24px', fontWeight: 600, padding: '12px 14px' }}
      >
        <Icon stroke={gold}>
          <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        </Icon>
        {request.action}
      </a>
    </div>
  )
}
