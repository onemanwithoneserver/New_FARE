import { ArrowsClockwise, ChalkboardTeacher, Handshake, Info, Medal, Sparkle, TrendUp, UsersThree, Wrench } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { HoverCard, InfoTooltip } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge, LineList } from '../../../../shared/ui'
import { intro, journey, journeyTitle, models, modelsTitle, path, powers, powerTitle, talk } from './data'

const journeyIcons = [ChalkboardTeacher, ArrowsClockwise, Handshake, TrendUp]
const powerIcons = [UsersThree, Wrench, Sparkle]
const modelIcons = [Medal, Handshake]

export default function TrainersDesktop() {
  return (
    <section className="pt-[clamp(36px,3.6cqw,56px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div
            className="bg-[#EBF3F0] [border:1px_solid_rgba(10,61,55,0.09)] rounded-[8px] py-[clamp(22px,2.8cqw,38px)] px-[clamp(18px,3cqw,40px)]"
          >
            <div className="ztr grid items-center">
              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(24px,2.35cqw,34px)] leading-[1.15]">
                {intro}
              </h2>
              <div className="ztb">
                <Button href={path.href}>{path.label}</Button>
              </div>
            </div>
            <div
              className="mt-[clamp(18px,2.2cqw,28px)] bg-[#F4E6B8] text-[#0A3D37] rounded-t-[8px] rounded-b-none py-[14px] px-[18px] text-center text-[20px] leading-[1.28] font-semibold tracking-[-0.018em]"
            >
              {journeyTitle}
            </div>
            <ol className="zfl m-0 p-0 grid">
              {journey.map(({ label, background, color }, i) => {
                const StepIcon = journeyIcons[i] ?? ChalkboardTeacher
                return (
                  <li
                    key={label}
                    className="list-none py-[18px] px-[14px] text-center text-[17.5px] leading-[1.3] font-semibold flex flex-col items-center justify-center gap-[8px]" style={{ background, color }}
                  >
                    <InfoTooltip content={`Step ${i + 1}: ${label} — ${journeyTitle}`}>
                      <span className="flex flex-col items-center gap-[8px] cursor-pointer">
                        <StepIcon aria-hidden="true" size={22} weight="duotone" className="opacity-[0.92]" />
                        <span>{label}</span>
                      </span>
                    </InfoTooltip>
                  </li>
                )
              })}
            </ol>

            <div className="mt-[clamp(24px,2.6cqw,36px)]">
              <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(22px,1.9cqw,27px)] leading-[1.18]">{powerTitle}</h3>
              <ul className="z3o mt-[16px] mx-0 mb-0 p-0 grid">
                {powers.map((power, i) => {
                  const PowerIcon = powerIcons[i] ?? UsersThree
                  return (
                    <li
                      key={power.title}
                      className="list-none [border-top:2px_solid_#E6C258] pt-[14px]"
                    >
                      <IconBadge size={38} radius={8} background="#FFFFFF" color={green} className="mb-[10px]">
                        <PowerIcon size={19} weight="duotone" />
                      </IconBadge>
                      <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">{power.title}</h3>
                      <p className="text-[17.5px] leading-[1.54] text-[#3F484A] text-pretty mt-[6px] mx-0 mb-0">{power.text}</p>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="mt-[clamp(24px,2.6cqw,36px)]">
              <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(22px,1.9cqw,27px)] leading-[1.18]">{modelsTitle}</h3>
              <div className="zmd grid mt-[16px]">
                {models.map((model, i) => {
                  const ModelIcon = modelIcons[i] ?? Medal
                  return (
                    <SpotlightCard
                      key={model.title}
                      className="fare-card text-[#0A3D37] rounded-[8px] p-[20px]"
                      spotlightColor={i === 0 ? 'rgba(230,194,88,0.18)' : 'rgba(27,118,107,0.14)'}
                      style={{ background: model.background }}
                    >
                      <div className="flex items-center justify-between gap-[12px] flex-wrap">
                        <div className="flex items-center gap-[12px]">
                          <IconBadge size={40} radius={8} background="#FFFFFF" color={i === 0 ? darkGold : green}>
                            <ModelIcon size={20} weight="duotone" />
                          </IconBadge>
                          <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(22px,1.85cqw,26px)] leading-[1.22]">{model.title}</h3>
                        </div>
                        <HoverCard
                          title={model.title}
                          align="right"
                          trigger={
                            <span
                              tabIndex={0}
                              className={`inline-flex items-center gap-[5px] py-[5px] px-[10px] rounded-full bg-[rgba(255,255,255,0.86)] [border:1px_solid_rgba(10,61,55,0.12)] text-[13px] font-semibold cursor-pointer ${(i === 0) ? "text-[#966E1B]" : "text-[#0A3D37]"}`}
                            >
                              <Info size={14} weight="duotone" />
                              <span>Best fit</span>
                            </span>
                          }
                        >
                          <p className="m-0 font-semibold text-[#0A3D37]">{model.note}</p>
                        </HoverCard>
                      </div>
                      <div className="mt-[16px] mx-0 mb-0">
                        <LineList className="z2" items={model.points} alpha={0.12} fontSize={17} />
                      </div>
                    </SpotlightCard>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-[16px] flex flex-wrap gap-y-[4px] gap-x-[26px] items-center">
            <p className="m-0 text-[19.5px] leading-[1.48] font-semibold text-[#0A3D37]">{talk.text}</p>
            <a href={talk.href} target="_blank" rel="noopener" className="fare-link inline-flex items-center gap-[8px] min-h-[44px] text-[#966E1B] text-[18.5px] leading-[1.35] font-semibold underline-offset-[5px] decoration-[1.75px]">
              <span>{talk.label}</span>
              <ArrowIcon size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
