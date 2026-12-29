import { ChatCircleDots, X } from '@phosphor-icons/react'
import { SmartLink } from '../../../../shared/SmartLink'
import { ArrowIcon } from '../../../../shared/ui'
import { promoBar, type PromoBarProps } from './data'

export default function PracticePromoBarDesktop({ barRef, visible, onClose }: PromoBarProps) {
  return (
    <aside
      ref={barRef}
      className={`${`${visible ? 'qstrip show' : 'qstrip'} sticky z-20 bg-[rgba(6,38,34,0.96)] [backdrop-filter:blur(12px)] [-webkit-backdrop-filter:blur(12px)] [border-top:2px_solid_#E6C258] shadow-[0_-8px_26px_-14px_rgba(6,38,34,0.38)]`} @container`}
      aria-label={promoBar.label}
    >
      <div className="qsrow flex items-center justify-center gap-[14px] pt-[10px] pr-[56px] pb-[10px] pl-[20px] relative">
        <span
          className="qic flex-none w-[38px] h-[38px] rounded-full bg-[rgba(230,194,88,0.16)] flex items-center justify-center text-[#E6C258]"
        >
          <ChatCircleDots aria-hidden="true" size={20} weight="duotone" />
        </span>
        <div className="qtx">
          <p className="q1 text-[#FFFFFF] text-[19px]">
            {promoBar.title}
          </p>
          <p className="q2 text-[#E6C258] text-[16.5px]">
            {promoBar.subtitle}
          </p>
        </div>
        <SmartLink className="qgo ml-[10px] inline-flex items-center min-h-[42px] no-underline" href={promoBar.href}>
          <span
            className="inline-flex items-center gap-[8px] rounded-[8px] bg-[#E6C258] text-[#0A3D37] text-[16px] leading-[22px] font-semibold py-[9px] px-[18px] whitespace-nowrap"
          >
            <span>{promoBar.action}</span>
            <ArrowIcon size={16} />
          </span>
        </SmartLink>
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
