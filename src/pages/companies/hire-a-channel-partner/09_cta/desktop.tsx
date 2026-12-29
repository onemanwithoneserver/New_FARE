import { Reveal } from '../../../../shared/motion'
import { ArrowIcon } from '../../../../shared/ui'
import { ctaContent } from './data'

export default function HireChannelPartnerCtaDesktop() {
  return (
    <section
      id="book"
      className="bg-[#EBF3F0] mt-[clamp(50px,4.9cqw,72px)] py-[clamp(48px,4.7cqw,68px)] px-[clamp(20px,3.4cqw,48px)]"
    >
      <Reveal>
        <div
          className="max-w-[1296px] my-0 mx-auto box-border flex flex-wrap gap-y-[26px] gap-x-[60px] items-center justify-between"
        >
          <div className="flex-[1_1_460px]">
            <h2
              className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
            >
              {ctaContent.titleLead}
              <span className="text-[#1F7A70] block">{ctaContent.titleAccent}</span>
            </h2>
            <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{ctaContent.subtitle}</p>
          </div>
          <a
            href={ctaContent.buttonHref}
            target="_blank"
            rel="noopener"
            className="btn inline-block no-underline box-border rounded-[8px] text-[19px] leading-[24px] font-semibold text-center py-[18px] px-[32px] bg-[#0A3D37] text-[#FFFFFF]"
          >
            <span className="inline-flex items-center justify-center gap-[10px]">
              <span>{ctaContent.buttonLabel}</span>
              <ArrowIcon size={18} />
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  )
}
