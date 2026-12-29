import { CheckCircle } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
import { Button } from '../../../../shared/ui'
import mentorMeetImg from '../../../../assets/images/practice/v5-men-meet.jpg'
import { mentoring } from './data'

export default function PracticeMentoringDesktop() {
  return (
    <section
      id="mentoring"
      className="[background:linear-gradient(145deg,#062622_0%,#0A3D37_58%,#104842_100%)] mt-[clamp(56px,5.6cqw,82px)] py-[clamp(56px,5.6cqw,82px)] px-[clamp(20px,3.4cqw,48px)] scroll-mt-[0]"
    >
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="pm2 grid">
            <div>
              <h2 className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
                {mentoring.title}
                <span className="block text-[#E6C258]">{mentoring.highlight}</span>
              </h2>
              <p className="mt-[12px] mx-0 mb-0 text-[19.5px] leading-[1.56] text-[#E6DCC4] text-pretty">{mentoring.intro}</p>
              <ul className="mt-[26px] mx-0 mb-0 p-0">
                {mentoring.steps.map((step) => (
                  <li key={step.title} className="list-none [border-top:1px_solid_rgba(255,255,255,0.2)] py-[14px] px-0">
                    <strong className="block text-[19.5px] leading-[1.28] font-semibold tracking-[-0.018em] text-[#FFFFFF]">
                      {step.title}
                    </strong>
                    <span className="block mt-[3px] text-[16.5px] leading-[1.42] text-[#D9E3DF]">{step.detail}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-[24px] flex flex-wrap gap-y-[12px] gap-x-[18px] items-center">
                <Button href={mentoring.cta.href} tone="gold">
                  {mentoring.cta.label}
                </Button>
              </div>
            </div>

            <div>
              <ProgressiveImage
                className="pmi w-full h-auto rounded-[8px]"
                alt={mentoring.imageAlt}
                width={714}
                height={584}
                src={mentorMeetImg}
                skeletonBg="rgba(255,255,255,0.08)"
              />
              <p className="mt-[26px] mx-0 mb-[8px] text-[16.5px] leading-[1.4] font-semibold text-[#E6C258]">{mentoring.areasTitle}</p>
              <div className="par grid">
                {mentoring.areas.map((area) => (
                  <p
                    key={area}
                    className="m-0 [border-top:1px_solid_rgba(255,255,255,0.2)] py-[10px] px-0 text-[17.5px] leading-[1.36] font-semibold text-[#FFFFFF] flex items-center gap-[8px]"
                  >
                    <CheckCircle aria-hidden="true" size={17} weight="duotone" className="text-[#E6C258] flex-none opacity-[0.92]" />
                    <span>{area}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
