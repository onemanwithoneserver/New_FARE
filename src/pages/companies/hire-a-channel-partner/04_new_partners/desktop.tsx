import { ShieldCheck } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { newPartnersContent } from './data'

export default function HireChannelPartnerNewPartnersDesktop() {
  return (
    <section id="new" className="pt-[clamp(48px,4.6cqw,66px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <p className="mt-0 mx-0 mb-[12px] text-[#966E1B] text-[17px] leading-[1.4] font-semibold">{newPartnersContent.eyebrow}</p>
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {newPartnersContent.title}
          </h2>
          <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{newPartnersContent.subtitle}</p>

          <ol className="z3b mt-[clamp(26px,2.8cqw,40px)] mx-0 mb-0 p-0 grid">
            {newPartnersContent.steps.map((step) => (
              <li
                key={step.number}
                className="list-none rounded-[8px] pt-[28px] px-[26px] pb-[30px]" style={{ background: step.bg }}
              >
                <span
                  aria-hidden="true"
                  className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[17px] font-semibold" style={{ background: step.badgeBg, color: step.badgeColor }}
                >
                  {step.number}
                </span>
                <div className="mt-[14px] mx-0 mb-[16px]">
                  <h3 className="m-0 text-[#0A3D37] text-[27px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                    {step.title}
                  </h3>
                </div>
                <ul className="m-0 p-0">
                  {step.items.map((item) => (
                    <li
                      key={item}
                      className="list-none [border-top:1px_solid_rgba(10,61,55,0.09)] py-[8px] px-0 text-[18px] leading-[1.35] font-semibold text-[#0A3D37]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="mt-[24px] flex gap-[14px] items-start">
            <ShieldCheck aria-hidden="true" size={28} weight="duotone" className="text-[#966E1B] flex-none block" />
            <p className="m-0 text-[20px] leading-[1.45] font-semibold text-[#0A3D37]">
              {newPartnersContent.verifiedLead}
              <span className="font-normal text-[#3F484A]">{newPartnersContent.verifiedRest}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
