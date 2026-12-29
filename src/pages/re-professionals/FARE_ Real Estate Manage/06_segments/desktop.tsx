import { Briefcase, Buildings, ChartPieSlice, MapTrifold } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { CommercialIllustration, PlottedIllustration, ReitsIllustration, ResidentialIllustration } from '../../../../shared/illustrations'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green } from '../../../../shared/theme'
import { IconBadge, LineList } from '../../../../shared/ui'
import { residential, segments, subtitle, title } from './data'

const segmentVisuals = [
  { Icon: MapTrifold, Art: PlottedIllustration },
  { Icon: Briefcase, Art: CommercialIllustration },
  { Icon: ChartPieSlice, Art: ReitsIllustration },
]

export default function SegmentsDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{title}</h2>
          <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{subtitle}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <div
            className="mt-[clamp(28px,2.8cqw,42px)] bg-[#F4F0E5] rounded-[8px] py-[clamp(24px,3cqw,44px)] px-[clamp(20px,3.4cqw,48px)]"
          >
            <div className="zr grid items-center">
              <div>
                <div className="flex items-center gap-[12px]">
                  <IconBadge size={40} radius={8} background="#FFFFFF" color={green}>
                    <Buildings size={20} weight="duotone" />
                  </IconBadge>
                  <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(24px,2cqw,29px)] leading-[1.18]">{residential.title}</h3>
                </div>
                <div
                  className="zart mt-[18px] rounded-[8px] overflow-hidden [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_22px_44px_-18px_rgba(6,38,34,0.28),0_4px_12px_-4px_rgba(6,38,34,0.1)] bg-[#08332E]"
                >
                  <ResidentialIllustration />
                </div>
              </div>
              <div className="z3l grid">
                {residential.groups.map((group) => (
                  <div key={group.label}>
                    <p className="mt-0 mx-0 mb-[10px] text-[16.5px] leading-[1.35] font-semibold text-[#966E1B]">{group.label}</p>
                    <LineList items={group.items} alpha={0.1} />
                  </div>
                ))}
              </div>
            </div>
            <div
              className="z3o z3m grid mt-[clamp(30px,3.2cqw,44px)] pt-[clamp(26px,2.8cqw,38px)] [border-top:1px_solid_rgba(10,61,55,0.09)]"
            >
              {segments.map((segment, idx) => {
                const visual = segmentVisuals[idx] ?? segmentVisuals[0]
                const SegIcon = visual.Icon
                const SegArt = visual.Art
                return (
                  <SpotlightCard
                    key={segment.title}
                    className="fare-card bg-[#FFFFFF] rounded-[8px] pt-[18px] px-[18px] pb-[16px] flex flex-col"
                    spotlightColor={idx === 1 ? 'rgba(27,118,107,0.14)' : 'rgba(230,194,88,0.18)'}
                  >
                    <div className="rounded-[8px] overflow-hidden mb-[16px]">
                      <SegArt />
                    </div>
                    <div className="flex items-center gap-[10px]">
                      <IconBadge size={36} radius={8} background="#F4F0E5" color={idx === 1 ? green : darkGold}>
                        <SegIcon size={19} weight="duotone" />
                      </IconBadge>
                      <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">{segment.title}</h3>
                    </div>
                    <div className="mt-[14px]">
                      <LineList items={segment.items} alpha={0.09} dotColor={idx === 1 ? '#1B766B' : gold} />
                    </div>
                  </SpotlightCard>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
