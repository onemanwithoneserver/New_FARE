import { ChalkboardTeacher, Medal, Trophy } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { gold } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { grow } from './data'

const growIcons = [Trophy, ChalkboardTeacher, Medal]

export default function FindAJobGrowDesktop() {
  return (
    <section
      id="grow"
      className="[background:linear-gradient(145deg,#062622_0%,#0A3D37_58%,#104842_100%)] mt-[clamp(56px,5.6cqw,82px)] py-[clamp(56px,5.6cqw,82px)] px-[clamp(20px,3.4cqw,48px)]"
    >
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2 className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
            {grow.title}
            <span className="block text-[#E6C258]">{grow.highlight}</span>
          </h2>
          <ul className="z3b mt-[clamp(30px,3.2cqw,46px)] mx-0 mb-0 p-0 grid gap-y-[28px] gap-x-[clamp(20px,2.6cqw,38px)]">
            {grow.items.map((item, idx) => {
              const ItemIcon = growIcons[idx] ?? Trophy
              return (
                <li key={item.title} className="list-none [border-top:3px_solid_#E6C258] pt-[18px]">
                  <IconBadge size={40} radius={8} background="rgba(227,195,90,0.14)" color={gold} className="mb-[14px]">
                    <ItemIcon size={20} weight="duotone" />
                  </IconBadge>
                  <h3 className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">{item.title}</h3>
                  <p className="mt-[7px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#D9E3DF] text-pretty">{item.text}</p>
                  <SmartLink
                    href={item.href}
                    className="fare-link inline-flex items-center gap-[7px] mt-[12px] py-[6px] px-0 text-[16.5px] leading-[1.4] font-semibold text-[#E6C258] underline-offset-[5px]"
                  >
                    <span>{item.action}</span>
                    <ArrowIcon size={15} />
                  </SmartLink>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
