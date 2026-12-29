import { ChatCircleDots, X } from '@phosphor-icons/react'
import { ArrowIcon } from '../../../../shared/ui'
import { associatesPromoBar, type AssociatesPromoBarProps } from './data'

export default function HireAssociatesPromoBarDesktop({ barRef, visible, onClose }: AssociatesPromoBarProps) {
  return (
    <aside
      ref={barRef}
      className={`${`${visible ? 'qstrip show' : 'qstrip'} sticky z-20 bg-[rgba(6,38,34,0.96)] [backdrop-filter:blur(12px)] [-webkit-backdrop-filter:blur(12px)] [border-top:2px_solid_#E6C258] shadow-[0_-8px_26px_-14px_rgba(6,38,34,0.38)]`} @container`}
      aria-label={associatesPromoBar.label}
    >
      <div className="qsrow flex items-center justify-center gap-[14px] pt-[9px] pr-[56px] pb-[9px] pl-[20px] relative">
        <span
          className="qic flex-none w-[38px] h-[38px] rounded-full bg-[rgba(227,195,90,0.18)] flex items-center justify-center text-[#E6C258]"
        >
          <ChatCircleDots aria-hidden="true" size={21} weight="duotone" />
        </span>
        <div className="qtx">
          <p className="q1 text-[#FFFFFF] text-[20px]">
            {associatesPromoBar.titleLead}
            <span className="text-[#E6C258]">{associatesPromoBar.titleAccent}</span>
          </p>
        </div>
        <a
          href={associatesPromoBar.href}
          target="_blank"
          rel="noopener"
          className="qgo ml-[10px] inline-flex items-center min-h-[44px] no-underline"
        >
          <span
            className="inline-flex items-center gap-[8px] rounded-[8px] bg-[#E6C258] text-[#0A3D37] text-[17px] leading-[22px] font-semibold py-[10px] px-[20px] whitespace-nowrap"
          >
            <span>{associatesPromoBar.action}</span>
            <ArrowIcon size={17} />
          </span>
        </a>
        <button
          type="button"
          className="qclose absolute right-[8px] top-[50%] [transform:translateY(-50%)] w-[38px] h-[38px] rounded-full border-0 bg-transparent text-[#B9D8D5] cursor-pointer flex items-center justify-center"
          onClick={onClose}
          aria-label="Close this bar"
        >
          <X aria-hidden="true" size={18} weight="bold" />
        </button>
      </div>
    </aside>
  )
}
