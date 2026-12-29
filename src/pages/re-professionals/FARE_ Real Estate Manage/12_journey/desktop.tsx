import { Buildings, GraduationCap, Medal } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, gold, green } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { help, intro, paths, title } from './data'

const pathIcons = [GraduationCap, Medal, Buildings]
const pathAccents = ['#1F7A70', darkGold, gold]

export default function JourneyDesktop() {
  return (
    <section id="start" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pb-[clamp(60px,6cqw,88px)]">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{title}</h2>
          <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{intro}</p>
        </Reveal>

        <ul className="grid grid-cols-3 gap-[18px] @max-[861px]/pg:grid-cols-1 mt-[clamp(28px,2.8cqw,40px)] mx-0 mb-0 p-0">
          {paths.map((path, idx) => {
            const PathIcon = pathIcons[idx] ?? GraduationCap
            const accent = pathAccents[idx] ?? gold
            return (
              <li key={path.title} className="list-none flex">
                <Reveal delay={idx * 0.05} className="flex flex-1">
                  <SpotlightCard
                    className="jcard flex-1 bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] pt-[26px] px-[24px] pb-[24px] flex flex-col justify-between gap-[28px]"
                    spotlightColor={idx === 0 ? 'rgba(27,118,107,0.12)' : 'rgba(230,194,88,0.16)'}
                    style={{ borderTop: `3px solid ${accent}` }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-[10px] mb-[16px]">
                        <IconBadge
                          size={44}
                          radius={8}
                          background={path.background}
                          color={idx === 0 ? green : darkGold}
                        >
                          <PathIcon size={22} weight="duotone" />
                        </IconBadge>
                        <span
                          className={`text-[13px] font-bold tabular-nums opacity-[0.72] ${(idx === 0) ? "text-[#0A3D37]" : "text-[#966E1B]"}`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(21px,1.75cqw,24px)] leading-[1.22]">
                        {path.title}
                      </h3>
                      <p className="text-[17.5px] leading-[1.58] text-[#3F484A] text-pretty mt-[10px] mx-0 mb-0" style={{ color: path.textColor }}>{path.text}</p>
                    </div>

                    <SmartLink
                      href={path.action.href}
                      className="jcta fare-shimmer-btn relative overflow-hidden inline-flex items-center justify-center gap-[9px] text-center no-underline rounded-[8px] [background:linear-gradient(135deg,#0A3D37_0%,#12544C_100%)] text-[#FFFFFF] text-[16px] leading-[24px] font-semibold py-[13px] px-[16px]"
                    >
                      <span>{path.action.label}</span>
                      <ArrowIcon size={16} />
                    </SmartLink>
                  </SpotlightCard>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal delay={0.1}>
          <p className="mt-[26px] mx-0 mb-0 text-[19px] leading-[1.5] font-semibold text-[#0A3D37]">
            {help.text}
            <a href={help.href} target="_blank" rel="noopener" className="fare-link inline-flex items-center gap-[8px] min-h-[44px] text-[#966E1B] text-[19px] leading-[1.35] font-semibold underline-offset-[5px] decoration-[1.75px]">
              <span>{help.label}</span>
              <ArrowIcon size={16} />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
