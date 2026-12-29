import {
  Briefcase,
  Handshake,
  HeartHandshake,
  Layers,
  Map,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Repeat,
  TrendingUp,
  UserRound,
  Users,
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { darkGold, gold, green, grey, panel, ring, sectionStyle, tight, wrap } from '../../../shared/theme'
import { IconBadge } from '../../../shared/ui'
import { categoriesRequest, categoriesSeeAreas, segmentsStrip, type TrainerCategory } from './data'

const categoryIcons: Record<string, ReactNode> = {
  'Sales Skills': <Handshake size={18} strokeWidth={1.8} />,
  'Market and Regulatory': <Map size={18} strokeWidth={1.8} />,
  'Buyer Personas and Advisory': <UserRound size={18} strokeWidth={1.8} />,
  'Digital Skills': <Megaphone size={18} strokeWidth={1.8} />,
  'Functional Skills': <Briefcase size={18} strokeWidth={1.8} />,
  'Cross-functional Skills': <Layers size={18} strokeWidth={1.8} />,
  'Communication and Language': <MessagesSquare size={18} strokeWidth={1.8} />,
  'Interpersonal Skills': <HeartHandshake size={18} strokeWidth={1.8} />,
  Leadership: <Users size={18} strokeWidth={1.8} />,
  'Channel Partner Path': <TrendingUp size={18} strokeWidth={1.8} />,
}

export function CategoriesSection({ children }: { children: ReactNode }) {
  return (
    <section id="categories" style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <div style={wrap}>{children}</div>
    </section>
  )
}

const faceStyle: CSSProperties = {
  gridArea: '1 / 1',
  boxSizing: 'border-box',
  borderRadius: 14,
  padding: '20px 18px 18px',
  display: 'flex',
  flexDirection: 'column',
  backfaceVisibility: 'hidden',
  textAlign: 'left',
}

interface TrainerFlipCardProps {
  category: TrainerCategory
  flipped: boolean
  onFlip: () => void
  darkBack?: boolean
}

export function TrainerFlipCard({ category, flipped, onFlip, darkBack }: TrainerFlipCardProps) {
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
        <span style={{ ...faceStyle, background: '#FFFFFF', boxShadow: ring(0.1) }}>
          <IconBadge size={36} radius={10} background="#F6F4EC" color="#5E817C" borderColor="rgba(11,59,54,0.08)">
            {categoryIcons[category.title] ?? <TrendingUp size={18} strokeWidth={1.8} />}
          </IconBadge>
          <strong style={{ marginTop: 14, fontSize: 19, lineHeight: 1.25, fontWeight: 600, letterSpacing: tight, color: green }}>
            {category.title}
          </strong>
          <span style={{ margin: '6px 0 16px', fontSize: 16, lineHeight: 1.42, color: grey, textWrap: 'pretty' }}>
            {category.summary}
          </span>
          <span
            className="flip-cue"
            style={{
              marginTop: 'auto',
              display: 'flex',
              gap: 7,
              alignItems: 'center',
              fontSize: 15,
              lineHeight: 1.3,
              fontWeight: 600,
              color: darkGold,
            }}
          >
            <Repeat aria-hidden="true" size={15} strokeWidth={2} style={{ flex: 'none', display: 'block' }} />
            <span>{categoriesSeeAreas}</span>
          </span>
        </span>
        <span
          aria-hidden={!flipped}
          style={{
            ...faceStyle,
            transform: 'rotateY(180deg)',
            ...(darkBack ? { background: green, color: '#FFFFFF' } : { background: '#F0F5F2', color: green, boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.12)' }),
          }}
        >
          <strong style={{ fontSize: 17, lineHeight: 1.25, fontWeight: 600, letterSpacing: tight, color: darkBack ? gold : darkGold }}>
            {category.title}
          </strong>
          <span style={{ marginTop: 12, display: 'grid', gap: 7, alignContent: 'start' }}>
            {category.topics.map((topic) => (
              <span key={topic} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 16, lineHeight: 1.3, fontWeight: 600 }}>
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

export function TrainerRequestPanel() {
  return (
    <div
      className="xrb"
      style={{
        ...panel,
        borderRadius: 14,
        background: '#FAF6EC',
        boxShadow: 'inset 0 4px 0 #E3C35A, inset 0 0 0 1px #ECD9A8',
      }}
    >
      <div>
        <h3 style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 23, lineHeight: 1.18 }}>
          {categoriesRequest.title}
        </h3>
        <p style={{ margin: '8px 0 0', fontSize: 16, lineHeight: 1.45, color: grey }}>{categoriesRequest.text}</p>
      </div>
      <a
        href={categoriesRequest.href}
        target="_blank"
        rel="noopener"
        className="xrb-cta"
        style={{
          display: 'flex',
          gap: 9,
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          borderRadius: 10,
          background: green,
          color: '#FFFFFF',
          fontSize: 17,
          lineHeight: '24px',
          fontWeight: 600,
          padding: '12px 14px',
        }}
      >
        <MessageCircle aria-hidden="true" size={18} strokeWidth={1.9} style={{ color: gold, flex: 'none' }} />
        <span>{categoriesRequest.action}</span>
      </a>
    </div>
  )
}

export function SegmentsBar() {
  return (
    <div
      style={{
        marginTop: 14,
        background: '#FFFFFF',
        borderRadius: 14,
        boxShadow: ring(0.1),
        boxSizing: 'border-box',
        padding: '18px 22px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px 24px',
        alignItems: 'center',
      }}
    >
      <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.3, fontWeight: 600, letterSpacing: tight, color: green }}>
        {segmentsStrip.title}
      </h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
        {segmentsStrip.items.map((item) => (
          <span
            key={item}
            style={{
              borderRadius: 999,
              background: '#ECE5D3',
              color: green,
              fontSize: 15,
              lineHeight: 1.4,
              fontWeight: 600,
              padding: '5px 13px',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
