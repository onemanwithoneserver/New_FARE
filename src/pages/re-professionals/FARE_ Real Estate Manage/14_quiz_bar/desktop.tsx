import { Trophy } from '@phosphor-icons/react'
import { ArrowIcon } from '../../../../shared/ui'
import { quizBar, type QuizBarProps } from './data'

export default function QuizBarDesktop({ barRef }: QuizBarProps) {
  return (
    <aside
      ref={barRef}
      className="qstrip show sticky bottom-0 z-20 bg-[rgba(6,38,34,0.96)] [backdrop-filter:blur(12px)] [-webkit-backdrop-filter:blur(12px)] [border-top:2px_solid_#E6C258] shadow-[0_-8px_26px_-14px_rgba(6,38,34,0.38)] @container"
      aria-label={quizBar.label}
    >
      <div className="qsrow flex items-center justify-center gap-[14px] py-[10px] px-[20px] relative">
        <span
          className="qic flex-none w-[38px] h-[38px] rounded-full bg-[rgba(230,194,88,0.16)] flex items-center justify-center text-[#E6C258]"
        >
          <Trophy aria-hidden="true" size={20} weight="duotone" />
        </span>
        <div className="qtx">
          <p className="q1 text-[#FFFFFF] text-[19px]">
            {quizBar.title}
          </p>
          <p className="q2 text-[#E6C258] text-[16.5px]">
            {quizBar.subtitle}
          </p>
        </div>
        <a className="qgo ml-[10px] inline-flex items-center min-h-[42px] no-underline" href={quizBar.href}>
          <span
            className="inline-flex items-center gap-[8px] rounded-[8px] bg-[#E6C258] text-[#0A3D37] text-[16px] leading-[22px] font-semibold py-[9px] px-[18px] whitespace-nowrap [transition:background-color_0.2s_ease]"
          >
            <span>{quizBar.action}</span>
            <ArrowIcon size={16} />
          </span>
        </a>
      </div>
    </aside>
  )
}
