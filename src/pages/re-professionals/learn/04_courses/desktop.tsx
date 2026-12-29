import { LockKey } from '@phosphor-icons/react'
import { CardArt } from '../../../../shared/cardArt'
import { Reveal } from '../../../../shared/motion'
import { ArrowIcon } from '../../../../shared/ui'
import { coursesCopy, previewCards } from './data'

export default function LearnCoursesDesktop() {
  return (
    <section id="courses" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 scroll-mt-[12px]">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{coursesCopy.title}</h2>
          <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{coursesCopy.intro}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <div
            className="lkw relative overflow-hidden mt-[clamp(24px,2.4cqw,34px)] rounded-[8px] bg-[#EEF5F2]"
          >
            <div className="lkg grid gap-[18px] p-[22px] [filter:blur(7px)] opacity-[0.75]" aria-hidden="true">
              {previewCards.map((card) => (
                <div key={card.art} className="lkc bg-[#FFFFFF] rounded-[8px] overflow-hidden">
                  <div className="relative h-[170px] overflow-hidden">
                    <CardArt kind={card.art} />
                  </div>
                  <div className="pt-[20px] px-[22px] pb-[26px] grid gap-[13px]">
                    <span className="block h-[18px] rounded-[4px] bg-[rgba(11,59,54,0.48)]" style={{ width: card.titleWidth }} />
                    <span className="block w-[92%] h-[11px] rounded-[4px] bg-[rgba(11,59,54,0.22)]" />
                    <span className="block w-[66%] h-[11px] rounded-[4px] bg-[rgba(11,59,54,0.22)]" />
                    <span className="block w-full h-[42px] rounded-[4px] bg-[rgba(11,59,54,0.58)]" />
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center p-[20px]">
              <div
                className="box-border w-full max-w-[430px] bg-[rgba(255,255,255,0.96)] [backdrop-filter:blur(12px)] [-webkit-backdrop-filter:blur(12px)] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_4px_12px_-4px_rgba(6,38,34,0.06),0_22px_42px_-20px_rgba(6,38,34,0.18)] py-[30px] px-[28px] text-center"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex w-[54px] h-[54px] rounded-full bg-[#F3E9CB] text-[#0A3D37] items-center justify-center"
                >
                  <LockKey size={25} weight="duotone" />
                </span>
                <h3 className="mt-[14px] mx-0 mb-0 text-[24px] leading-[1.24] font-semibold tracking-[-0.018em] text-[#0A3D37]">
                  {coursesCopy.launchTitle}
                </h3>
                <a
                  className="fcl fare-link mt-[20px] inline-flex w-full box-border items-center justify-center gap-[9px] no-underline bg-[#0A3D37] text-[#FFFFFF] rounded-[8px] py-[13px] px-[16px] text-[17.5px] leading-[24px] font-semibold"
                  href={coursesCopy.ctaHref}
                >
                  <span>{coursesCopy.ctaLabel}</span>
                  <ArrowIcon size={16} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
