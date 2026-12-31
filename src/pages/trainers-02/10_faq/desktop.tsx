import { FaqAccordionSection } from '../../../shared/FaqAccordion'
import { SmartLink } from '../../../shared/SmartLink'
import { ArrowIcon } from '../../../shared/ui'
import { faqBanner, faqHeading, faqNextNav, trainerFaqItems } from './data'

export default function TrainersFaqDesktop() {
  return (
    <>
      <FaqAccordionSection
        heading={faqHeading}
        items={trainerFaqItems}
        leftLabel="Trainers"
        topSub="Trainer partnership"
        pills={['Keep Your Brand', 'Own Your Content', 'Built-in Tools']}
        afterContent={
          <div
            className="mt-[32px] mx-0 mb-0 bg-[#EBF3F0] shadow-[inset_0_4px_0_#E6C258] rounded-[8px] pt-[24px] px-[clamp(22px,3cqw,40px)] pb-[22px] flex flex-wrap gap-y-[18px] gap-x-[32px] items-center justify-between"
          >
            <p
              className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(23px,2cqw,29px)] leading-[1.08] text-balance"
            >
              {faqBanner.lead}
              <span className="text-[#966E1B]">{faqBanner.accent}</span>
            </p>
            <div>
              <a
                href={faqBanner.ctaHref}
                target="_blank"
                rel="noopener"
                className="btn fare-shimmer-btn relative overflow-hidden inline-block no-underline box-border rounded-[8px] text-[17px] leading-[24px] font-semibold text-center py-[14px] px-[26px] bg-[#0A3D37] text-[#FFFFFF]"
              >
                <span className="relative z-[1] inline-flex items-center justify-center gap-[10px]">
                  <span>{faqBanner.ctaLabel}</span>
                  <ArrowIcon size={18} />
                </span>
              </a>
            </div>
          </div>
        }
      />

      <nav className="nxt pt-0 px-[clamp(20px,3.4cqw,48px)] pb-[clamp(40px,4cqw,56px)]" aria-label="Next">
        <div
          className="max-w-[1296px] my-0 mx-auto [border-top:1px_solid_rgba(11,59,54,0.2)] pt-[22px] flex flex-wrap gap-y-[4px] gap-x-[14px] items-center"
        >
          <span className="text-[18px] leading-[1.5] text-[#3F484A]">{faqNextNav.prompt}</span>
          <SmartLink
            href={faqNextNav.href}
            className="fare-link inline-flex gap-[8px] items-center min-h-[44px] text-[18px] leading-[1.4] font-semibold text-[#966E1B] underline-offset-[5px]"
          >
            <span>{faqNextNav.linkLabel}</span>
            <ArrowIcon size={19} />
          </SmartLink>
        </div>
      </nav>
    </>
  )
}
