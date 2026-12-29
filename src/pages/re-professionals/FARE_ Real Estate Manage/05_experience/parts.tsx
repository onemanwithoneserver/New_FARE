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
import type { ReactNode } from 'react'
import { DotPattern } from '../../../../shared/AnimatedUI'
import { darkGold, gold, green } from '../../../../shared/theme'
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
    <section id="experience" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">{children}</div>
    </section>
  )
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
      className="exp-card [font:inherit] text-[inherit] cursor-pointer border-0 bg-transparent p-0 w-full h-full grid [perspective:1200px]"
      onClick={onFlip}
      aria-expanded={flipped}
    >
      <span
        className="fin grid [transform-style:preserve-3d]"
        style={{ transform: `rotateY(${flipped ? 180 : 0}deg)`, transitionDelay: `${delayMs}ms` }}
      >
        <span
          className="[grid-area:1_/_1] box-border rounded-[8px] pt-[20px] px-[20px] pb-[18px] flex flex-col [backface-visibility:hidden] [-webkit-backface-visibility:hidden] text-left" style={{ background: area.background, borderTop: `3px solid ${accent}` }}
        >
          <span className="flex items-center justify-between gap-[10px]">
            <IconBadge
              size={40}
              radius={8}
              background="#FFFFFF"
              color={labelColor}
            >
              {areaIcons[area.title] ?? <TrendUp size={20} weight="duotone" />}
            </IconBadge>
            <span
              className="inline-flex items-center gap-[6px] py-[4px] px-[10px] rounded-full bg-[rgba(255,255,255,0.84)] [border:1px_solid_rgba(10,61,55,0.09)] text-[12.5px] leading-[1.2] font-bold tabular-nums" style={{ color: labelColor }}
            >
              <span>{numLabel}</span>
            </span>
          </span>

          <strong className="mt-[15px] text-[19.5px] leading-[1.24] font-semibold tracking-[-0.018em] text-[#0A3D37] text-balance">
            {area.title}
          </strong>
          <span className="mt-[7px] mx-0 mb-[14px] text-[15.5px] leading-[1.46] text-[#3F484A] text-pretty">
            {area.summary}
          </span>

          <span
            className="mt-auto pt-[12px] [border-top:1px_dashed_rgba(10,61,55,0.12)] flex items-center justify-between gap-[10px]"
          >
            <span className="text-[14px] leading-[1.3] font-semibold" style={{ color: labelColor }}>
              {seeAreas}
            </span>
            <span
              className="flip-cue-btn w-[28px] h-[28px] rounded-full bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.1)] inline-flex items-center justify-center flex-none"
              aria-hidden="true"
              style={{ color: labelColor }}
            >
              <ArrowsClockwise size={14} weight="duotone" />
            </span>
          </span>
        </span>

        <span
          aria-hidden={!flipped}
          className="[grid-area:1_/_1] box-border rounded-[8px] pt-[20px] px-[20px] pb-[18px] flex flex-col [backface-visibility:hidden] [-webkit-backface-visibility:hidden] text-left [transform:rotateY(180deg)] [background:linear-gradient(155deg,#0A3D37_0%,#062622_100%)] [border-top:3px_solid_#E6C258] text-[#FFFFFF]"
        >
          <span className="flex items-start justify-between gap-[10px]">
            <span>
              <span
                className="block text-[12px] font-bold tracking-[0.06em] text-[#E6C258] tabular-nums"
              >
                {numLabel}
              </span>
              <strong className="block mt-[2px] text-[17px] leading-[1.24] font-semibold tracking-[-0.018em] text-[#FFFFFF]">
                {area.title}
              </strong>
            </span>
            <span
              aria-hidden="true"
              className="w-[28px] h-[28px] rounded-full bg-[rgba(255,255,255,0.1)] [border:1px_solid_rgba(230,194,88,0.28)] text-[#E6C258] inline-flex items-center justify-center flex-none"
            >
              <ArrowsClockwise size={14} weight="duotone" />
            </span>
          </span>

          <span className="mt-[14px] flex flex-wrap gap-[7px] [align-content:flex-start]">
            {area.topics.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center gap-[6px] py-[5px] px-[10px] rounded-full bg-[rgba(255,255,255,0.1)] [border:1px_solid_rgba(230,194,88,0.28)] text-[13.5px] leading-[1.3] font-semibold text-[#FBF9F4]"
              >
                <span aria-hidden="true" className="flex-none w-[5px] h-[5px] rounded-full bg-[#E6C258]" />
                <span>{topic}</span>
              </span>
            ))}
          </span>

          <span
            className="mt-auto pt-[11px] [border-top:1px_dashed_rgba(255,255,255,0.14)] flex items-center justify-between text-[13px] font-semibold text-[#E6DCC4]"
          >
            <span>{area.topics.length} areas</span>
            <span className="text-[#E6C258]">Flip back</span>
          </span>
        </span>
      </span>
    </button>
  )
}

export function RequestPanel({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className={`exp-req-card relative overflow-hidden box-border rounded-[8px] [background:linear-gradient(135deg,#FAF6EC_0%,#F4E9CB_100%)] [border:1px_solid_rgba(150,110,27,0.2)] [border-top:3px_solid_#E6C258] flex justify-between ${(wide) ? "py-[24px] px-[28px]" : "py-[22px] px-[20px]"} ${(wide) ? "flex-row" : "flex-col"} ${(wide) ? "flex-wrap" : ""} ${(wide) ? "items-center" : "items-stretch"} ${(wide) ? "gap-y-[18px] gap-x-[24px]" : "gap-[18px]"}`}
    >
      <DotPattern color="rgba(150,110,27,0.14)" gap={20} opacity={0.5} />
      <div className={`relative z-[1] flex items-start gap-[14px] ${(wide) ? "flex-[1_1_220px]" : ""}`}>
        <IconBadge size={44} radius={8} background="#FFFFFF" color={darkGold}>
          <ChatCircleDots size={22} weight="duotone" />
        </IconBadge>
        <div>
          <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[22px] leading-[1.2]">
            {request.title}
          </h3>
          <p className="mt-[6px] mx-0 mb-0 text-[16px] leading-[1.48] text-[#3F484A]">
            {request.text}
          </p>
        </div>
      </div>
      <a
        href={request.href}
        target="_blank"
        rel="noopener"
        className={`exp-req-cta relative z-[1] inline-flex gap-[8px] items-center justify-center no-underline rounded-[8px] bg-[#0A3D37] text-[#FFFFFF] text-[16px] leading-[24px] font-semibold flex-none ${(wide) ? "py-[12px] px-[22px]" : "py-[12px] px-[16px]"}`}
      >
        <ChatCircleDots aria-hidden="true" size={18} weight="duotone" className="text-[#E6C258] flex-none" />
        <span>{request.action}</span>
        <ArrowIcon size={15} />
      </a>
    </div>
  )
}
