import { Buildings, ChalkboardTeacher, MapTrifold, UserCircleCheck } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { SmartLink } from '../../../shared/SmartLink'
import { darkGold, green } from '../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../shared/ui'
import { pathGroups, pathsCopy } from './data'

const groupIcons = [UserCircleCheck, Buildings, MapTrifold, ChalkboardTeacher]

export default function ContactPathsDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{pathsCopy.title}</h2>
          <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{pathsCopy.intro}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="cg4 mt-[clamp(26px,2.8cqw,40px)] mx-0 mb-0 grid">
            {pathGroups.map((group, idx) => {
              const GroupIcon = groupIcons[idx] ?? UserCircleCheck
              return (
                <SpotlightCard
                  key={group.title}
                  className="fare-card rounded-[8px] p-[clamp(22px,2.2cqw,30px)]"
                  spotlightColor={idx === 1 || idx === 2 ? 'rgba(27,118,107,0.14)' : 'rgba(230,194,88,0.18)'}
                  style={{ background: group.background }}
                >
                  <IconBadge
                    size={40}
                    radius={8}
                    background="#FFFFFF"
                    color={idx === 1 || idx === 2 ? green : darkGold}
                    className="mb-[14px]"
                  >
                    <GroupIcon size={20} weight="duotone" />
                  </IconBadge>
                  <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">{group.title}</h3>
                  <ul className="mt-[14px] mx-0 mb-0 p-0">
                    {group.links.map((item) => (
                      <li key={item.label} className="list-none [border-top:1px_solid_rgba(10,61,55,0.09)]">
                        <SmartLink
                          className="cpl flex gap-[12px] justify-between items-center min-h-[46px] box-border py-[10px] px-0 text-[#0A3D37] no-underline text-[17.5px] leading-[1.35] font-semibold"
                          href={item.href}
                        >
                          <span>{item.label}</span>
                          <ArrowIcon size={16} />
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
