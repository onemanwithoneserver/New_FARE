import { Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
import jobDesktopImg from '../../../../assets/images/hire-an-employee/v2-j4-d.jpg'
import jobMobileImg from '../../../../assets/images/hire-an-employee/v2-j4-m.jpg'
import templatesDesktopImg from '../../../../assets/images/hire-an-employee/v2-t4-d.jpg'
import templatesMobileImg from '../../../../assets/images/hire-an-employee/v2-t4-m.jpg'
import { funnelStages, quickPostHeader } from './data'

function StepBadge({ num }: { num: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex-none w-[34px] h-[34px] rounded-full bg-[#0A3D37] text-[#E6C258] flex items-center justify-center text-[17px] font-semibold"
    >
      {num}
    </span>
  )
}

export default function HireEmployeeQuickPostDesktop() {
  return (
    <section id="post" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <p className="mt-0 mx-0 mb-[8px] text-[17px] leading-[1.4] font-semibold text-[#966E1B]">{quickPostHeader.eyebrow}</p>
          <div className="flex flex-wrap gap-y-[12px] gap-x-[64px] items-end justify-between mb-[26px]">
            <div className="flex-[1_1_460px] max-w-[820px]">
              <h2
                className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
              >
                {quickPostHeader.title}
              </h2>
              <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{quickPostHeader.subtitle}</p>
            </div>
          </div>

          <div className="pcp bg-[#F4F0E5] rounded-[8px]">
            <div className="pc1 grid items-start">
              <div>
                <div className="flex gap-[13px] items-start mb-[16px]">
                  <StepBadge num={quickPostHeader.step1.number} />
                  <div className="pt-[3px]">
                    <h3 className="m-0 font-semibold tracking-[-0.018em] text-[22px] leading-[1.28] text-[#0A3D37] text-balance">
                      {quickPostHeader.step1.title}
                    </h3>
                    <p className="mt-[3px] mx-0 mb-0 text-[17px] leading-[1.45] text-[#3F484A]">{quickPostHeader.step1.subtitle}</p>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] rounded-[8px] overflow-hidden">
                  <div className="cw">
                    <ProgressiveImage
                      alt={quickPostHeader.step1.desktopAlt}
                      src={templatesDesktopImg}
                      className="w-full h-auto aspect-[1296_/_1440]"
                    />
                  </div>
                  <div className="cs">
                    <ProgressiveImage
                      alt={quickPostHeader.step1.mobileAlt}
                      src={templatesMobileImg}
                      className="w-full h-auto aspect-[816_/_1610] object-cover [object-position:center_top]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="flex gap-[13px] items-start mb-[16px]">
                  <StepBadge num={quickPostHeader.step2.number} />
                  <div className="pt-[3px]">
                    <h3 className="m-0 font-semibold tracking-[-0.018em] text-[22px] leading-[1.28] text-[#0A3D37] text-balance">
                      {quickPostHeader.step2.title}
                    </h3>
                    <p className="mt-[3px] mx-0 mb-0 text-[17px] leading-[1.45] text-[#3F484A]">{quickPostHeader.step2.subtitle}</p>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] rounded-[8px] overflow-hidden">
                  <div className="cw">
                    <ProgressiveImage
                      alt={quickPostHeader.step2.alt}
                      src={jobDesktopImg}
                      className="w-full h-auto aspect-[1120_/_1111]"
                    />
                  </div>
                  <div className="cs">
                    <ProgressiveImage
                      alt={quickPostHeader.step2.alt}
                      src={jobMobileImg}
                      className="w-full h-auto aspect-[808_/_1312]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-[24px] mx-0 mb-0 text-[17px] leading-[1.5] text-[#3F484A]">
              {quickPostHeader.otherRolePrompt}
              <a
                href={quickPostHeader.otherRoleHref}
                target="_blank"
                rel="noopener"
                className="text-[#0A3D37] font-semibold underline-offset-[4px] inline-block py-[4px] px-0"
              >
                {quickPostHeader.otherRoleLink}
              </a>
            </p>
          </div>

          <div className="pcp pf bg-[#EEF5F2] rounded-[8px]">
            <div className="flex gap-[13px] items-start mb-[16px]">
              <StepBadge num={quickPostHeader.step3.number} />
              <div className="pt-[3px]">
                <h3 className="m-0 font-semibold tracking-[-0.018em] text-[22px] leading-[1.28] text-[#0A3D37] text-balance">
                  {quickPostHeader.step3.title}
                </h3>
                <p className="mt-[3px] mx-0 mb-0 text-[17px] leading-[1.45] text-[#3F484A]">{quickPostHeader.step3.subtitle}</p>
              </div>
            </div>

            <ol className="emp-fg mt-[24px] mx-0 mb-0 p-0 grid">
              {funnelStages.map((stage) => (
                <li key={stage.name} className="emp-fs list-none min-w-0">
                  <h4
                    className="emp-fh m-0 box-border text-[18px] leading-[1.3] font-semibold py-[15px] px-[16px]"
                    style={{ background: stage.headerBg, color: stage.headerColor }}
                  >
                    {stage.name}
                  </h4>
                  <ul className="emp-fc m-0 p-0 grid gap-[9px]">
                    {stage.candidates.map((cand) => (
                      <li
                        key={cand.name}
                        className="list-none bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.09)] rounded-[8px] py-[12px] px-[15px]"
                      >
                        <p className="m-0 text-[16.5px] leading-[1.35] font-semibold text-[#0A3D37]">{cand.name}</p>
                        <p className="mt-[1px] mx-0 mb-0 text-[15px] leading-[1.4] text-[#3F484A]">{cand.role}</p>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
