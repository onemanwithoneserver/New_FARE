import { Fragment } from 'react'
import { BorderBeam, DotPattern } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { ArrowIcon } from '../../../shared/ui'
import { getWeekStatusMessage, weekBands, weekContent, weekDays, weekRows, type BandKey, type WeekProps } from './data'

const bandColors: Record<BandKey, string> = {
  peak: '#F4E5B5',
  nonPeak: '#5BB7AD',
  off: '#0A3D37',
}

export default function TrainersWeekDesktop({ active, onToggle }: WeekProps) {
  const statusText = getWeekStatusMessage(active)

  return (
    <section id="book" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <Reveal>
        <div
          className="max-w-[1296px] my-0 mx-auto box-border relative overflow-hidden [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] shadow-[inset_0_4px_0_#E6C258] rounded-[8px] py-[clamp(32px,3.6cqw,54px)] px-[clamp(16px,4cqw,56px)]"
        >
          <DotPattern opacity={0.38} />
          <div className="relative z-[1] max-w-[860px] mb-[28px]">
            <p className="mt-0 mx-0 mb-[8px] text-[17px] leading-[1.4] font-semibold text-[#E6C258]">{weekContent.eyebrow}</p>
            <h2
              className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
            >
              {weekContent.titleLead}
              <span className="text-[#E6C258]">{weekContent.titleAccent}</span>
            </h2>
          </div>

          <div className="wkg grid gap-y-[24px] gap-x-[44px] items-center">
            <div>
              <p className="mt-0 mx-0 mb-[12px] text-[17px] leading-[1.4] font-semibold text-[#E6DCC4]">
                {weekContent.tapPrompt}
              </p>
              <ul className="m-0 p-0 grid gap-[10px]">
                {weekBands.map((band) => {
                  const isSelected = active[band.key]
                  return (
                    <li key={band.key} className="list-none">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onToggle(band.key)}
                        className={`cursor-pointer [font:inherit] text-left w-full border-0 rounded-[8px] pt-[16px] px-[18px] pb-[17px] text-[#FFFFFF] flex gap-[14px] [transition:background_0.2s,transform_0.2s] ${(isSelected) ? "bg-[rgba(255,255,255,0.14)]" : "bg-[rgba(255,255,255,0.06)]"}`}
                      >
                        <span
                          aria-hidden="true"
                          className="flex-none w-[18px] h-[18px] mt-[4px] rounded-[4px]" style={{ background: band.swatch }}
                        />
                        <span>
                          <strong className="block text-[20px] leading-[1.3] font-semibold tracking-[-0.018em]">
                            {band.title}
                          </strong>
                          <span className="block text-[16px] leading-[1.4] font-semibold text-[#E6C258]">
                            {band.subtitle}
                          </span>
                          <span className="block mt-[5px] text-[16px] leading-[1.45] text-[#E6DCC4]">
                            {band.description}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div
              className="relative bg-[#FFFFFF] rounded-[8px] pt-[22px] px-[clamp(14px,2cqw,26px)] pb-[24px] box-border"
            >
              <BorderBeam duration={11} borderRadius={8} />
              <div className="flex justify-between gap-[12px] items-center mb-[16px]">
                <h3 className="m-0 text-[21px] leading-[1.3] font-semibold tracking-[-0.018em] text-[#0A3D37]">
                  {weekContent.cardTitle}
                </h3>
                <span
                  className="rounded-full bg-[#F4F0E5] text-[#0A3D37] text-[15px] leading-[1.3] font-semibold py-[4px] px-[11px]"
                >
                  {weekContent.badge}
                </span>
              </div>

              <div className="wkc grid gap-[6px]" role="img" aria-label={weekContent.gridAriaLabel}>
                <span />
                {weekDays.map((day) => (
                  <span key={day} className="text-center text-[15px] leading-[1.3] font-semibold text-[#0A3D37]">
                    {day}
                  </span>
                ))}
                {weekRows.map((row) => (
                  <Fragment key={row.label}>
                    <span className="wkr self-center text-[15px] leading-[1.2] font-semibold text-[#3F484A]">
                      {row.label}
                    </span>
                    {row.slots.map((slotBand, idx) => (
                      <span
                        key={`${row.label}-${weekDays[idx]}`}
                        className="h-[clamp(38px,4cqw,54px)] rounded-[8px] [transition:background_0.45s]" style={{ background: active[slotBand] ? bandColors[slotBand] : '#F2EDE1' }}
                      />
                    ))}
                  </Fragment>
                ))}
              </div>

              <p
                aria-live="polite"
                className="mt-[18px] mx-0 mb-0 min-h-[28px] text-[19px] leading-[1.4] font-semibold tracking-[-0.018em] text-[#0A3D37]"
              >
                <span>{statusText}</span>
              </p>
            </div>
          </div>

          <div
            className="mt-[30px] pt-[28px] [border-top:1px_solid_rgba(255,255,255,0.2)] flex flex-wrap gap-y-[20px] gap-x-[40px] items-center justify-between"
          >
            <div className="flex-[1_1_380px]">
              <p
                className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.018em] text-[clamp(25px,2.6cqw,36px)] leading-[1.08] text-balance"
              >
                {weekContent.ctaHeading}
              </p>
              <p className="mt-[10px] mx-0 mb-0 text-[17px] leading-[1.5] text-[#E6DCC4]">{weekContent.ctaNote}</p>
            </div>
            <div>
              <a
                href={weekContent.ctaHref}
                target="_blank"
                rel="noopener"
                className="btn btn-gold fare-shimmer-btn relative overflow-hidden inline-block no-underline box-border rounded-[8px] text-[19px] leading-[24px] font-semibold text-center py-[18px] px-[32px] [background:linear-gradient(135deg,#E6C258_0%,#F1D47C_100%)] text-[#0A3D37]"
              >
                <span className="inline-flex items-center justify-center gap-[10px]">
                  <span>{weekContent.ctaLabel}</span>
                  <ArrowIcon size={19} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
