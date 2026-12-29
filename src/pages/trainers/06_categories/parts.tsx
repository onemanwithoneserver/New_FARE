import {
  ArrowsClockwise,
  Briefcase,
  ChatCircleDots,
  ChatsTeardrop,
  Handshake,
  MapTrifold,
  MegaphoneSimple,
  Stack,
  TrendUp,
  UserFocus,
  UsersThree,
} from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { IconBadge } from '../../../shared/ui'
import { categoriesRequest, categoriesSeeAreas, segmentsStrip, type TrainerCategory } from './data'

const categoryIcons: Record<string, ReactNode> = {
  'Sales Skills': <Handshake size={19} weight="duotone" />,
  'Market and Regulatory': <MapTrifold size={19} weight="duotone" />,
  'Buyer Personas and Advisory': <UserFocus size={19} weight="duotone" />,
  'Digital Skills': <MegaphoneSimple size={19} weight="duotone" />,
  'Functional Skills': <Briefcase size={19} weight="duotone" />,
  'Cross-functional Skills': <Stack size={19} weight="duotone" />,
  'Communication and Language': <ChatsTeardrop size={19} weight="duotone" />,
  'Interpersonal Skills': <Handshake size={19} weight="duotone" />,
  Leadership: <UsersThree size={19} weight="duotone" />,
  'Channel Partner Path': <TrendUp size={19} weight="duotone" />,
}

export function CategoriesSection({ children }: { children: ReactNode }) {
  return (
    <section id="categories" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">{children}</div>
    </section>
  )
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
      className="fcard [font:inherit] text-[inherit] cursor-pointer border-0 bg-transparent p-0 w-full h-full grid [perspective:1100px]"
      onClick={onFlip}
      aria-expanded={flipped}
    >
      <span className="fin grid [transform-style:preserve-3d]" style={{ transform: `rotateY(${flipped ? 180 : 0}deg)` }}>
        <span className="[grid-area:1_/_1] box-border rounded-[8px] pt-[20px] px-[18px] pb-[18px] flex flex-col [backface-visibility:hidden] text-left bg-[#FFFFFF]">
          <IconBadge size={38} radius={8} background="#F6F4EC" color="#5E817C">
            {categoryIcons[category.title] ?? <TrendUp size={19} weight="duotone" />}
          </IconBadge>
          <strong className="mt-[14px] text-[19px] leading-[1.25] font-semibold tracking-[-0.018em] text-[#0A3D37]">
            {category.title}
          </strong>
          <span className="mt-[6px] mx-0 mb-[16px] text-[16px] leading-[1.42] text-[#3F484A] text-pretty">
            {category.summary}
          </span>
          <span
            className="flip-cue mt-auto flex gap-[7px] items-center text-[15px] leading-[1.3] font-semibold text-[#966E1B]"
          >
            <ArrowsClockwise aria-hidden="true" size={16} weight="duotone" className="flex-none block" />
            <span>{categoriesSeeAreas}</span>
          </span>
        </span>
        <span
          aria-hidden={!flipped}
          className={`[grid-area:1_/_1] box-border rounded-[8px] pt-[20px] px-[18px] pb-[18px] flex flex-col [backface-visibility:hidden] text-left [transform:rotateY(180deg)] ${darkBack ? 'bg-[#0A3D37] text-[#FFFFFF]' : 'bg-[#EBF3F0] text-[#0A3D37]'}`}
        >
          <strong className={`text-[17px] leading-[1.25] font-semibold tracking-[-0.018em] ${(darkBack) ? "text-[#E6C258]" : "text-[#966E1B]"}`}>
            {category.title}
          </strong>
          <span className="mt-[12px] grid gap-[7px] content-start">
            {category.topics.map((topic) => (
              <span key={topic} className="flex gap-[9px] items-start text-[16px] leading-[1.3] font-semibold">
                <span className="flex-none w-[6px] h-[6px] mt-[7px] rounded-full bg-[#E6C258]" />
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
      className="xrb rounded-[8px] [border:1px_solid_rgba(10,61,55,0.09)] py-[24px] px-[22px] box-border flex flex-col justify-between gap-[16px] bg-[#FAF6EC] [border-top:3px_solid_#E6C258]"
    >
      <div>
        <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[23px] leading-[1.18]">
          {categoriesRequest.title}
        </h3>
        <p className="mt-[8px] mx-0 mb-0 text-[16px] leading-[1.45] text-[#3F484A]">{categoriesRequest.text}</p>
      </div>
      <a
        href={categoriesRequest.href}
        target="_blank"
        rel="noopener"
        className="xrb-cta flex gap-[9px] items-center justify-center no-underline rounded-[8px] bg-[#0A3D37] text-[#FFFFFF] text-[17px] leading-[24px] font-semibold py-[12px] px-[14px]"
      >
        <ChatCircleDots aria-hidden="true" size={18} weight="duotone" className="text-[#E6C258] flex-none" />
        <span>{categoriesRequest.action}</span>
      </a>
    </div>
  )
}

export function SegmentsBar() {
  return (
    <div
      className="mt-[14px] bg-[#FFFFFF] rounded-[8px] box-border py-[18px] px-[22px] flex flex-wrap gap-y-[12px] gap-x-[24px] items-center"
    >
      <h3 className="m-0 text-[20px] leading-[1.3] font-semibold tracking-[-0.018em] text-[#0A3D37]">
        {segmentsStrip.title}
      </h3>
      <div className="flex flex-wrap gap-[7px]">
        {segmentsStrip.items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-[#ECE5D3] text-[#0A3D37] text-[15px] leading-[1.4] font-semibold py-[5px] px-[13px]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
