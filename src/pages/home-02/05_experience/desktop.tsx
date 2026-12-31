import { ArrowsClockwise } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { YoutubeShortPlayer } from '../../../shared/YoutubeVideoShowcase'
import { areas, heading, introGrid, seeAreas, type ExperienceProps } from './data'
import { ExperienceSection, FlipCard } from './parts'

export default function ExperienceDesktop({ flips, bulkFlip, allFlipped, onFlip, onToggleAll, areaRef }: ExperienceProps) {
  return (
    <ExperienceSection>
      <Reveal>
        <div
          className="flex flex-wrap items-end justify-between gap-y-[16px] gap-x-[28px]"
        >
          <div className="max-w-[660px]">
            <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
              {heading.lead}
              <span className="text-[#1F7A70]">{heading.highlight}</span>
            </h2>
            <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{introGrid}</p>
          </div>
          <div className="flex items-center gap-[10px] flex-wrap">
            <button
              type="button"
              className={`exp-toggle-all cursor-pointer inline-flex items-center gap-[8px] py-[8px] px-[16px] rounded-full [font-family:inherit] text-[14.5px] leading-[1.3] font-semibold ${(allFlipped) ? "[border:1px_solid_#0A3D37]" : "[border:1px_solid_rgba(10,61,55,0.16)]"} ${(allFlipped) ? "bg-[#0A3D37]" : "bg-[#FFFFFF]"} ${(allFlipped) ? "text-[#FFFFFF]" : "text-[#0A3D37]"}`}
              onClick={onToggleAll}
              aria-pressed={allFlipped}
            >
              <ArrowsClockwise
                aria-hidden="true"
                size={15}
                weight="duotone"
                className={`[transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1)] ${(allFlipped) ? "text-[#E6C258]" : "text-[#966E1B]"} ${(allFlipped) ? "[transform:rotate(180deg)]" : "[transform:rotate(0deg)]"}`}
              />
              <span>{allFlipped ? 'Show summaries' : seeAreas}</span>
            </button>
          </div>
        </div>
      </Reveal>

      <ul
        ref={areaRef}
        className="grid grid-cols-4 gap-4 @max-[1121px]/pg:grid-cols-3 @max-[1121px]/pg:gap-[14px] @max-[861px]/pg:grid-cols-2 @max-[540px]/pg:grid-cols-1 mt-[clamp(28px,2.8cqw,40px)] mx-0 mb-0 p-0"
      >
        {areas.map((area, i) => (
          <li key={area.title} className="list-none grid min-h-[248px]">
            <Reveal delay={Math.min(i * 0.03, 0.24)} y={14} className="grid h-full">
              <FlipCard
                area={area}
                index={i}
                flipped={!!flips[i]}
                delayMs={bulkFlip ? Math.min(i * 32, 250) : 0}
                onFlip={() => onFlip(i)}
              />
            </Reveal>
          </li>
        ))}
        <li className="col-span-1 @[541px]/pg:col-span-2 grid list-none min-h-[248px]">
          <Reveal delay={0.22} y={14} className="grid h-full">
            <YoutubeShortPlayer
              title="What you will experience with FARE"
              aspectClassName="h-full min-h-[248px]"
            />
          </Reveal>
        </li>
      </ul>
    </ExperienceSection>
  )
}
