import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { InfoPopover, InfoTooltip } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { textLink } from '../../../../shared/theme'
import { ArrowIcon } from '../../../../shared/ui'
import { roles, title } from './data'

export default function RolesDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{title}</h2>
        </Reveal>
        <div className="zrl grid mt-[clamp(28px,2.8cqw,42px)]">
          {roles.map((role, rIdx) => (
            <SpotlightCard
              key={role.title}
              className="fare-card box-border w-full min-w-0 rounded-[8px] py-[clamp(24px,2.8cqw,40px)] px-[clamp(20px,2.5cqw,38px)] flex flex-col justify-between"
              spotlightColor={rIdx === 0 ? 'rgba(27,118,107,0.12)' : 'rgba(230,194,88,0.16)'}
              style={{ background: role.background }}
            >
              <div>
                <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(24px,2cqw,29px)] leading-[1.18]">{role.title}</h3>
                <p className="mt-[6px] mx-0 mb-0 text-[18.5px] leading-[1.52] text-pretty" style={{ color: role.introColor }}>{role.intro}</p>
                <div className="mt-[18px]">
                  <InfoPopover label={role.listLabel} title={role.listLabel}>
                    <p className="m-0 font-semibold text-[#0A3D37] leading-[1.55]">{role.list}</p>
                  </InfoPopover>
                </div>
              </div>
              <div>
                <ol
                  className="zso mt-[24px] mx-0 mb-0 p-0 grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[8px] items-end [border-bottom:4px_solid_#0A3D37]"
                >
                  {role.steps.map(([label, background, color], i) => (
                    <li
                      key={label}
                      className="zst min-w-0 max-w-full overflow-hidden break-words [overflow-wrap:anywhere] list-none box-border rounded-t-[8px] rounded-b-none py-[12px] px-[10px] text-[clamp(13px,1.02cqw,15px)] leading-[1.28] font-semibold"
                      style={{ background, color, minHeight: 80 + i * 40 }}
                    >
                      <InfoTooltip
                        content={`Stage ${i + 1} of ${role.steps.length}: ${label}`}
                        className="block w-full min-w-0 cursor-pointer"
                      >
                        <span className="block break-words [overflow-wrap:anywhere]">{label}</span>
                      </InfoTooltip>
                    </li>
                  ))}
                </ol>
                <p className="mt-[20px] mx-0 mb-[4px] text-[19px] leading-[1.4] font-semibold text-[#0A3D37]">{role.promise}</p>
                <SmartLink href={role.link.href} className="fare-link" style={textLink(role.link.color)}>
                  <span>{role.link.label}</span>
                  <ArrowIcon size={16} />
                </SmartLink>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
