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
import { DotPattern } from '../../../../shared/AnimatedUI'
import { darkGold, gold, green, grey, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { request, seeAreas, type Area } from './data'

const areaIcons: Record<string, ReactNode> = {
  'Sales Skills': <TrendUp size={20} weight="duotone" />,
  'Market and Regulatory': <Buildings size={20} weight="duotone" />,
  'Buyer Personas and Advisory': <UserFocus size={20} weight="duotone" />,
  'Digital Skills': <DeviceMobile size={20} weight="duotone" />,
  'Functional Skills': <ClipboardText size={20} weight="duotone" />,
  'Cross-functional Skills': <Stack size={20} weight="duotone" />,
  'Communication and Language': <ChatsTeardrop size={20} weight="duotone" />,
  'Interpersonal Skills': <Handshake size={20} weight="duotone" />,
  Leadership: <Compass size={20} weight="duotone" />,
  'Channel Partner Path': <ShareNetwork size={20} weight="duotone" />,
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
  padding: '20px 20px 18px',
  display: 'flex',
  flexDirection: 'column',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  textAlign: 'left',
}

interface FlipCardProps {
  area: Area
  index: number
  flipped: boolean
  delayMs?: number
  onFlip: () => void
}

export function FlipCard({ area, index, flipped, delayMs = 0, onFlip }: FlipCardProps) {
  const isMint = area.background === '#EEF5F2'
  const numLabel = String(index + 1).padStart(2, '0')
  const accent = isMint ? '#1F7A70' : gold
  const labelColor = isMint ? green : darkGold

  return (
    <button
      type="button"
      className="exp-card"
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
        perspective: '1200px',
      }}
    >
      <span
        className="fin"
        style={{
          display: 'grid',
          transformStyle: 'preserve-3d',
          transform: `rotateY(${flipped ? 180 : 0}deg)`,
          transitionDelay: `${delayMs}ms`,
        }}
      >
        <span
          style={{
            ...face,
            background: area.background,
            borderTop: `3px solid ${accent}`,
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <IconBadge
              size={40}
              radius={8}
              background="#FFFFFF"
              color={labelColor}
            >
              {areaIcons[area.title] ?? <TrendUp size={20} weight="duotone" />}
            </IconBadge>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.84)',
                border: '1px solid rgba(10,61,55,0.09)',
                fontSize: 12.5,
                lineHeight: 1.2,
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                color: labelColor,
              }}
            >
              <span>{numLabel}</span>
            </span>
          </span>

          <strong style={{ marginTop: 15, fontSize: 19.5, lineHeight: 1.24, fontWeight: 600, letterSpacing: tight, color: green, textWrap: 'balance' }}>
            {area.title}
          </strong>
          <span style={{ margin: '7px 0 14px', fontSize: 15.5, lineHeight: 1.46, color: grey, textWrap: 'pretty' }}>
            {area.summary}
          </span>

          <span
            style={{
              marginTop: 'auto',
              paddingTop: 12,
              borderTop: '1px dashed rgba(10,61,55,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <span style={{ fontSize: 14, lineHeight: 1.3, fontWeight: 600, color: labelColor }}>
              {seeAreas}
            </span>
            <span
              className="flip-cue-btn"
              aria-hidden="true"
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: '#FFFFFF',
                border: '1px solid rgba(10,61,55,0.1)',
                color: labelColor,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <ArrowsClockwise size={14} weight="duotone" />
            </span>
          </span>
        </span>

        <span
          aria-hidden={!flipped}
          style={{
            ...face,
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(155deg, #0A3D37 0%, #062622 100%)',
            borderTop: `3px solid ${gold}`,
            color: '#FFFFFF',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
            <span>
              <span
                style={{
                  display: 'block',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: gold,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {numLabel}
              </span>
              <strong style={{ display: 'block', marginTop: 2, fontSize: 17, lineHeight: 1.24, fontWeight: 600, letterSpacing: tight, color: '#FFFFFF' }}>
                {area.title}
              </strong>
            </span>
            <span
              aria-hidden="true"
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(230,194,88,0.28)',
                color: gold,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <ArrowsClockwise size={14} weight="duotone" />
            </span>
          </span>

          <span style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 7, alignContent: 'flex-start' }}>
            {area.topics.map((topic) => (
              <span
                key={topic}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 10px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(230,194,88,0.28)',
                  fontSize: 13.5,
                  lineHeight: 1.3,
                  fontWeight: 600,
                  color: '#FBF9F4',
                }}
              >
                <span aria-hidden="true" style={{ flex: 'none', width: 5, height: 5, borderRadius: '50%', background: gold }} />
                <span>{topic}</span>
              </span>
            ))}
          </span>

          <span
            style={{
              marginTop: 'auto',
              paddingTop: 11,
              borderTop: '1px dashed rgba(255,255,255,0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 13,
              fontWeight: 600,
              color: '#E6DCC4',
            }}
          >
            <span>{area.topics.length} areas</span>
            <span style={{ color: gold }}>Flip back</span>
          </span>
        </span>
      </span>
    </button>
  )
}

export function RequestPanel({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className="exp-req-card"
      style={{
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        borderRadius: 8,
        padding: wide ? '24px 28px' : '22px 20px',
        background: 'linear-gradient(135deg, #FAF6EC 0%, #F4E9CB 100%)',
        border: '1px solid rgba(150,110,27,0.2)',
        borderTop: `3px solid ${gold}`,
        display: 'flex',
        flexDirection: wide ? 'row' : 'column',
        flexWrap: wide ? 'wrap' : undefined,
        alignItems: wide ? 'center' : 'stretch',
        justifyContent: 'space-between',
        gap: wide ? '18px 24px' : 18,
      }}
    >
      <DotPattern color="rgba(150,110,27,0.14)" gap={20} opacity={0.5} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-start', gap: 14, flex: wide ? '1 1 220px' : undefined }}>
        <IconBadge size={44} radius={8} background="#FFFFFF" color={darkGold}>
          <ChatCircleDots size={22} weight="duotone" />
        </IconBadge>
        <div>
          <h3 style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 22, lineHeight: 1.2 }}>
            {request.title}
          </h3>
          <p style={{ margin: '6px 0 0', fontSize: 16, lineHeight: 1.48, color: grey }}>
            {request.text}
          </p>
        </div>
      </div>
      <a
        href={request.href}
        target="_blank"
        rel="noopener"
        className="exp-req-cta"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'inline-flex',
          gap: 8,
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          borderRadius: 8,
          background: green,
          color: '#FFFFFF',
          fontSize: 16,
          lineHeight: '24px',
          fontWeight: 600,
          padding: wide ? '12px 22px' : '12px 16px',
          flex: 'none',
        }}
      >
        <ChatCircleDots aria-hidden="true" size={18} weight="duotone" style={{ color: gold, flex: 'none' }} />
        <span>{request.action}</span>
        <ArrowIcon size={15} />
      </a>
    </div>
  )
}
