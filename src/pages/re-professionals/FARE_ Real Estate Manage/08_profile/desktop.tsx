import { CheckCircle, FileText, SealCheck } from '@phosphor-icons/react'
import { LottieVerifiedPulse } from '../../../../shared/AnimatedIllustrations'
import { DotPattern } from '../../../../shared/AnimatedUI'
import { InfoPopover } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { columns, comparisons, highlight, intro, title, verified } from './data'


export default function ProfileDesktop() {
  return (
    <section
      className="relative overflow-hidden [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] mt-[clamp(56px,5.2cqw,82px)] py-[clamp(52px,5cqw,76px)] px-[clamp(20px,3.4cqw,48px)]"
    >
      <DotPattern opacity={0.42} />
      <div className="max-w-[1296px] my-0 mx-auto box-border relative z-[1]">
        <Reveal>
          <div className="zpr grid items-center">
            <div>
              <h2 className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
                {title}
                <span className="text-[#E6C258] block">{highlight}</span>
              </h2>
              <p className="mt-[14px] mx-0 mb-0 text-[19.5px] leading-[1.58] text-[#E6DCC4] text-pretty">{intro}</p>
            </div>
            <div>
              <div className="zrv grid mb-[12px]">
                <h3 className="m-0 py-0 px-[clamp(14px,2cqw,26px)] text-[17px] leading-[1.3] font-semibold inline-flex items-center gap-[8px] text-[#D3E2DF]">
                  <FileText aria-hidden="true" size={18} weight="duotone" className="opacity-[0.85] flex-none" />
                  <span>{columns.resume}</span>
                </h3>
                <h3 className="m-0 py-0 px-[clamp(14px,2cqw,26px)] text-[17px] leading-[1.3] font-semibold inline-flex items-center gap-[8px] text-[#E6C258]">
                  <SealCheck aria-hidden="true" size={19} weight="duotone" className="flex-none" />
                  <span>{columns.profile}</span>
                </h3>
              </div>
              <ul className="m-0 p-0 grid gap-[10px]">
                {comparisons.map(([resume, profile]) => (
                  <li key={resume} className="zrv zrv-row list-none grid">
                    <p
                      className="m-0 py-[19px] px-[clamp(14px,2cqw,26px)] text-[clamp(16.5px,1.45cqw,20px)] leading-[1.3] flex items-center gap-[11px] bg-[rgba(255,255,255,0.1)] text-[#E7EFED] rounded-l-[8px] rounded-r-none font-normal"
                    >
                      {resume}
                    </p>
                    <p
                      className="m-0 py-[19px] px-[clamp(14px,2cqw,26px)] text-[clamp(16.5px,1.45cqw,20px)] leading-[1.3] flex items-center gap-[11px] [background:linear-gradient(135deg,#E6C258_0%,#F0D278_100%)] text-[#0A3D37] rounded-l-none rounded-r-[8px] font-semibold tracking-[-0.018em]"
                    >
                      <CheckCircle aria-hidden="true" size={19} weight="duotone" className="text-[#0A3D37] flex-none" />
                      <span>{profile}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="mt-[clamp(34px,3.4cqw,50px)] pt-[clamp(24px,2.5cqw,34px)] [border-top:1px_solid_rgba(255,255,255,0.14)] flex gap-[16px] items-center"
          >
            <LottieVerifiedPulse size={54} />
            <div className="flex flex-wrap items-center gap-y-[8px] gap-x-[16px]">
              <h3 className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">{verified.title}</h3>
              <InfoPopover label="How verification works" title={verified.title} tone="dark">
                <p className="m-0">{verified.text}</p>
              </InfoPopover>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
