import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { coCreateContent } from './data'

export default function HireChannelPartnerCoCreateDesktop() {
  return (
    <section className="pt-[clamp(48px,4.6cqw,66px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {coCreateContent.title}
          </h2>

          <ol className="z3o mt-[28px] mx-0 mb-0 p-0 grid">
            {coCreateContent.steps.map((step) => (
              <li key={step.title} className="list-none [border-top:4px_solid_#E6C258] pt-[16px]">
                <h3 className="m-0 text-[#0A3D37] text-[27px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                  {step.title}
                </h3>
                <p className="mt-[6px] mx-0 mb-0 text-[18px] leading-[1.55] text-[#3F484A] text-pretty">{step.body}</p>
              </li>
            ))}
          </ol>

          <div
            className="cgr mt-[clamp(40px,4.2cqw,60px)] bg-[#EEF5F2] rounded-[8px] py-[clamp(26px,3.2cqw,46px)] px-[clamp(20px,3.4cqw,50px)] grid items-center"
          >
            <div>
              <p className="mt-0 mx-0 mb-[12px] text-[#966E1B] text-[17px] leading-[1.4] font-semibold">{coCreateContent.afterEyebrow}</p>
              <h3 className="m-0 text-[#0A3D37] text-[29px] leading-[1.18] font-semibold tracking-[-0.018em] text-balance">
                {coCreateContent.afterTitle}
              </h3>
              <p className="mt-[8px] mx-0 mb-0 text-[18px] leading-[1.55] text-[#3F484A] text-pretty">{coCreateContent.afterBody}</p>
              <div className="mt-[10px]">
                <SmartLink
                  href={coCreateContent.afterLinkHref}
                  className="inline-flex items-center gap-[8px] min-h-[44px] text-[#0A3D37] text-[18px] leading-[1.35] font-semibold underline-offset-[5px] decoration-[2px]"
                >
                  {coCreateContent.afterLinkLabel}
                </SmartLink>
              </div>
            </div>

            <ul className="m-0 p-0">
              {coCreateContent.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="list-none [border-top:1px_solid_rgba(10,61,55,0.09)] py-[11px] px-0 text-[20px] leading-[1.28] tracking-[-0.018em] font-semibold text-[#0A3D37]"
                >
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
