import { CheckCircle2, CircleAlert } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { ContextDialog } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { darkGold } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { callout, gaps, gapsTitle, subtitle, title } from './data'

export function LostSection({ children }: { children: ReactNode }) {
  const [gapsOpen, setGapsOpen] = useState(false)

  return (
    <section id="lost" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{title}</h2>
          <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{subtitle}</p>
        </Reveal>
        {children}

        <Reveal delay={0.05}>
          <div
            className="mt-[clamp(28px,3cqw,40px)] bg-[#F4F0E5] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.09)] py-[18px] px-[24px] flex flex-wrap items-center justify-between gap-y-[14px] gap-x-[24px]"
          >
            <div className="flex items-center gap-[14px]">
              <IconBadge size={40} radius={8} background="#FFFFFF" color={darkGold}>
                <CircleAlert size={20} strokeWidth={2} />
              </IconBadge>
              <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(19px,1.6cqw,23px)] leading-[1.22]">{gapsTitle}</h3>
            </div>
            <button
              type="button"
              onClick={() => setGapsOpen(true)}
              className="exp-toggle-all cursor-pointer inline-flex items-center gap-[8px] py-[10px] px-[18px] rounded-full [border:1px_solid_rgba(10,61,55,0.16)] bg-[#FFFFFF] text-[#0A3D37] [font-family:inherit] text-[15px] leading-[1.3] font-semibold"
            >
              <span>See details</span>
              <ArrowIcon size={15} />
            </button>
          </div>
        </Reveal>

      {/*   <Reveal delay={0.08}>
          <div
            className="relative overflow-hidden mt-[18px] [background:linear-gradient(135deg,#FAF3DD_0%,#F4E6B8_100%)] [border:1px_solid_rgba(150,110,27,0.22)] [border-top:3px_solid_#E6C258] rounded-[8px] py-[clamp(24px,2.8cqw,36px)] px-[clamp(20px,3.2cqw,42px)] flex flex-wrap gap-y-[20px] gap-x-[36px] items-center justify-between"
          >
            <DotPattern color="rgba(150,110,27,0.14)" gap={20} opacity={0.45} />
            <div className="relative z-[1] flex-[1_1_420px] flex items-center gap-[18px]">
              <IconBadge size={44} radius={8} background="#FFFFFF" color={green} borderColor="rgba(11,59,54,0.1)">
                <Target size={21} strokeWidth={1.9} />
              </IconBadge>
              <p
                className="m-0 text-[#0A3D37] text-[clamp(22px,2.2cqw,32px)] leading-[1.18] font-semibold tracking-[-0.018em] text-balance"
              >
                {callout.text}
              </p>
            </div>
            <div className="relative z-[1]">
              <Button href={callout.href}>{callout.action}</Button>
            </div>
          </div>
        </Reveal> */}
      </div>

      <ContextDialog
        open={gapsOpen}
        onClose={() => setGapsOpen(false)}
        eyebrow={subtitle}
        title={gapsTitle}
        maxWidth={680}
        footerNote={callout.text}
      >
        <ul className="m-0 p-0 [border-bottom:1px_solid_rgba(10,61,55,0.16)]">
          {gaps.map(([strength, gap]) => (
            <li
              key={strength}
              className="list-none grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-y-[8px] gap-x-[20px] [border-top:1px_solid_rgba(10,61,55,0.16)] py-[14px] px-[4px] text-[16.5px] leading-[1.42]"
            >
              <span className="flex items-start gap-[10px] font-semibold text-[#0A3D37]">
                <CheckCircle2 aria-hidden="true" size={18} strokeWidth={2} className="text-[#1F7A70] flex-none mt-[3px]" />
                <span>{strength}</span>
              </span>
              <span className="flex items-start gap-[10px] font-semibold text-[#966E1B]">
                <CircleAlert aria-hidden="true" size={18} strokeWidth={2} className="text-[#966E1B] flex-none mt-[3px]" />
                <span>{gap}</span>
              </span>
            </li>
          ))}
        </ul>
      </ContextDialog>
    </section>
  )
}
