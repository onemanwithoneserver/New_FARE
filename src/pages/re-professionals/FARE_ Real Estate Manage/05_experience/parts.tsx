import {
  ArrowsClockwise,
  Buildings,
  ChatCircleDots,
  ChatsTeardrop,
  ClipboardText,
  Compass,
  DeviceMobile,
  Handshake,
  ShareNetwork,
  Stack,
  TrendUp,
  UserFocus,
} from '@phosphor-icons/react'
import type { CSSProperties, ReactNode } from 'react'
import { darkGold, gold, green, grey, panel, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { request, seeAreas, type Area } from './data'

const areaIcons: Record<string, ReactNode> = {
  'Sales Skills': <TrendUp size={19} weight="duotone" />,
  'Market and Regulatory': <Buildings size={19} weight="duotone" />,
  'Buyer Personas and Advisory': <UserFocus size={19} weight="duotone" />,
  'Digital Skills': <DeviceMobile size={19} weight="duotone" />,
  'Functional Skills': <ClipboardText size={19} weight="duotone" />,
  'Cross-functional Skills': <Stack size={19} weight="duotone" />,
  'Communication and Language': <ChatsTeardrop size={19} weight="duotone" />,
  'Interpersonal Skills': <Handshake size={19} weight="duotone" />,
  Leadership: <Compass size={19} weight="duotone" />,
  'Channel Partner Path': <ShareNetwork size={19} weight="duotone" />,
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
  borderRadius: 8,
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
        <span style={{ ...face, background: area.background, boxShadow: '0 10px 26px -18px rgba(6,38,34,0.14)' }}>
          <IconBadge
            size={38}
            radius={8}
            background="#FFFFFF"
            color={area.background === '#EEF5F2' ? green : darkGold}
            style={{ marginBottom: 14 }}
          >
            {areaIcons[area.title] ?? <TrendUp size={19} weight="duotone" />}
          </IconBadge>
          <strong style={{ fontSize: 20, lineHeight: 1.24, fontWeight: 600, letterSpacing: tight, color: green }}>{area.title}</strong>
          <span style={{ margin: '7px 0 16px', fontSize: 15.5, lineHeight: 1.45, color: grey, textWrap: 'pretty' }}>{area.summary}</span>
          <span className="flip-cue" style={{ marginTop: 'auto', display: 'flex', gap: 7, alignItems: 'center', fontSize: 14.5, lineHeight: 1.3, fontWeight: 600, color: darkGold }}>
            <ArrowsClockwise aria-hidden="true" size={15} weight="duotone" style={{ flex: 'none', display: 'block' }} />
            <span>{seeAreas}</span>
          </span>
        </span>
        <span
          aria-hidden={!flipped}
          style={{
            ...face,
            transform: 'rotateY(180deg)',
            ...(darkBack ? { background: green, color: '#FFFFFF' } : { background: '#EEF5F2', color: green, boxShadow: '0 14px 30px -18px rgba(6,38,34,0.18)' }),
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
    <div
      className="xrb"
      style={{
        ...panel,
        background: '#FAF6EC',
        borderTop: `3px solid ${gold}`,
        boxShadow: '0 14px 30px -20px rgba(150,110,27,0.18)',
      }}
    >
      <div>
        <IconBadge size={38} radius={8} background="#FFFFFF" color={darkGold} style={{ marginBottom: 14 }}>
          <ChatCircleDots size={19} weight="duotone" />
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
          borderRadius: 8,
          background: green,
          color: '#FFFFFF',
          fontSize: 16.5,
          lineHeight: '24px',
          fontWeight: 600,
          padding: '12px 14px',
        }}
      >
        <ChatCircleDots aria-hidden="true" size={18} weight="duotone" style={{ color: gold, flex: 'none' }} />
        <span>{request.action}</span>
      </a>
    </div>
  )
}
