import {
  ClipboardCheck,
  Compass,
  HeartHandshake,
  Landmark,
  Layers,
  MessageCircle,
  MessageSquare,
  Network,
  RotateCw,
  Smartphone,
  TrendingUp,
  UserSearch,
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { darkGold, gold, green, grey, panel, ring, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { request, seeAreas, type Area } from './data'

const areaIcons: Record<string, ReactNode> = {
  'Sales Skills': <TrendingUp size={17} strokeWidth={1.9} />,
  'Market and Regulatory': <Landmark size={17} strokeWidth={1.9} />,
  'Buyer Personas and Advisory': <UserSearch size={17} strokeWidth={1.9} />,
  'Digital Skills': <Smartphone size={17} strokeWidth={1.9} />,
  'Functional Skills': <ClipboardCheck size={17} strokeWidth={1.9} />,
  'Cross-functional Skills': <Layers size={17} strokeWidth={1.9} />,
  'Communication and Language': <MessageSquare size={17} strokeWidth={1.9} />,
  'Interpersonal Skills': <HeartHandshake size={17} strokeWidth={1.9} />,
  Leadership: <Compass size={17} strokeWidth={1.9} />,
  'Channel Partner Path': <Network size={17} strokeWidth={1.9} />,
}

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
  borderRadius: 16,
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
      style={{
        font: 'inherit',
        color: 'inherit',
        cursor: 'pointer',
        border: 0,
        background: 'transparent',
        padding: 0,
        width: '100%',
        height: '100%',
        display: 'grid',
        perspective: '1100px',
      }}
    >
      <span className="fin" style={{ display: 'grid', transformStyle: 'preserve-3d', transform: `rotateY(${flipped ? 180 : 0}deg)` }}>
        <span style={{ ...face, background: area.background, boxShadow: ring(0.09) }}>
          <IconBadge
            size={36}
            radius={10}
            background="#FFFFFF"
            color={area.background === '#EEF5F2' ? green : darkGold}
            borderColor="rgba(11,59,54,0.09)"
            style={{ marginBottom: 14 }}
          >
            {areaIcons[area.title] ?? <TrendingUp size={17} strokeWidth={1.9} />}
          </IconBadge>
          <strong style={{ fontSize: 20, lineHeight: 1.24, fontWeight: 600, letterSpacing: tight, color: green }}>{area.title}</strong>
          <span style={{ margin: '7px 0 16px', fontSize: 15.5, lineHeight: 1.45, color: grey, textWrap: 'pretty' }}>{area.summary}</span>
          <span className="flip-cue" style={{ marginTop: 'auto', display: 'flex', gap: 7, alignItems: 'center', fontSize: 14.5, lineHeight: 1.3, fontWeight: 600, color: darkGold }}>
            <RotateCw aria-hidden="true" size={14} strokeWidth={2.2} style={{ flex: 'none', display: 'block' }} />
            <span>{seeAreas}</span>
          </span>
        </span>
        <span
          aria-hidden={!flipped}
          style={{
            ...face,
            transform: 'rotateY(180deg)',
            ...(darkBack ? { background: green, color: '#FFFFFF' } : { background: '#EEF5F2', color: green, boxShadow: ring(0.14) }),
          }}
        >
          <strong style={{ fontSize: 16.5, lineHeight: 1.25, fontWeight: 600, letterSpacing: tight, color: darkBack ? gold : darkGold }}>{area.title}</strong>
          <span style={{ marginTop: 12, display: 'grid', gap: 7, alignContent: 'start' }}>
            {area.topics.map((topic) => (
              <span key={topic} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 15.5, lineHeight: 1.32, fontWeight: 600 }}>
                <span style={{ flex: 'none', width: 6, height: 6, marginTop: 7, borderRadius: '50%', background: gold }} />
                <span>{topic}</span>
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
    <div className="xrb" style={{ ...panel, background: '#FAF6EC', boxShadow: 'inset 0 3px 0 #E3C35A, inset 0 0 0 1px rgba(138,102,32,0.22)' }}>
      <div>
        <IconBadge size={36} radius={10} background="#FFFFFF" color={darkGold} borderColor="rgba(138,102,32,0.18)" style={{ marginBottom: 14 }}>
          <MessageCircle size={17} strokeWidth={1.9} />
        </IconBadge>
        <h3 style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 22, lineHeight: 1.2 }}>{request.title}</h3>
        <p style={{ margin: '8px 0 0', fontSize: 15.5, lineHeight: 1.48, color: grey }}>{request.text}</p>
      </div>
      <a
        href={request.href}
        target="_blank"
        rel="noopener"
        className="xrb-cta"
        style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          borderRadius: 11,
          background: green,
          color: '#FFFFFF',
          fontSize: 16.5,
          lineHeight: '24px',
          fontWeight: 600,
          padding: '12px 14px',
        }}
      >
        <MessageCircle aria-hidden="true" size={17} strokeWidth={2} style={{ color: gold, flex: 'none' }} />
        <span>{request.action}</span>
      </a>
    </div>
  )
}
