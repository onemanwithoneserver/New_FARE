import { ShieldCheck } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { ArrowIcon } from '../../../../shared/ui'
import { associatesCtaContent } from './data'

export default function HireAssociatesCtaDesktop() {
  return (
    <>
      <section id="book" className="pt-[clamp(40px,4cqw,56px)] px-[clamp(20px,3.4cqw,48px)] pb-[clamp(56px,5.6cqw,80px)]">
        <div className="max-w-[1296px] my-0 mx-auto box-border">
          <Reveal>
            <div className="flex gap-[14px] items-start mt-0 mx-0 mb-[clamp(28px,3cqw,40px)]">
              <ShieldCheck aria-hidden="true" size={28} weight="duotone" className="text-[#966E1B] flex-none block" />
              <p className="m-0 text-[18px] leading-[1.55] text-[#3F484A]">
                <strong className="font-semibold text-[#0A3D37]">{associatesCtaContent.shieldStrong}</strong>
                {associatesCtaContent.shieldRest}
              </p>
            </div>

            <div
              className="pst bg-[#EBF3F0] rounded-[8px] flex gap-y-[24px] gap-x-[40px] items-center justify-between"
            >
              <div>
                <h2
                  className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
                >
                  {associatesCtaContent.title}
                </h2>
                <p className="mt-[8px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{associatesCtaContent.subtitle}</p>
              </div>
              <div className="tb2 flex-none flex flex-wrap gap-[12px]">
                <a
                  href={associatesCtaContent.primaryCta.href}
                  target="_blank"
                  rel="noopener"
                  className="btn inline-block no-underline box-border rounded-[8px] text-[17px] leading-[24px] font-semibold text-center py-[14px] px-[26px] bg-[#0A3D37] text-[#FFFFFF]"
                >
                  <span className="inline-flex items-center justify-center gap-[10px]">
                    <span>{associatesCtaContent.primaryCta.label}</span>
                    <ArrowIcon size={18} />
                  </span>
                </a>
                <a
                  href={associatesCtaContent.secondaryCta.href}
                  target="_blank"
                  rel="noopener"
                  className="btn inline-block no-underline box-border rounded-[8px] text-[17px] leading-[24px] font-semibold text-center py-[14px] px-[26px] bg-[rgba(255,255,255,0.72)] text-[#0A3D37]"
                >
                  <span className="inline-flex items-center justify-center gap-[10px]">
                    {associatesCtaContent.secondaryCta.label}
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <nav className="nxt pt-0 px-[clamp(20px,3.4cqw,48px)] pb-[clamp(40px,4cqw,56px)]" aria-label="Next">
        <div
          className="max-w-[1296px] my-0 mx-auto [border-top:1px_solid_rgba(11,59,54,0.2)] pt-[22px] flex flex-wrap gap-y-[4px] gap-x-[14px] items-center"
        >
          <span className="text-[18px] leading-[1.5] text-[#3F484A]">{associatesCtaContent.nextPrompt}</span>
          <SmartLink
            href={associatesCtaContent.nextLinkHref}
            className="inline-flex gap-[8px] items-center min-h-[44px] text-[18px] leading-[1.4] font-semibold text-[#966E1B] underline-offset-[5px]"
          >
            <span>{associatesCtaContent.nextLinkLabel}</span>
            <ArrowIcon size={19} />
          </SmartLink>
        </div>
      </nav>
    </>
  )
}
