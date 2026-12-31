import {
  ArrowsClockwise,
  ArrowsLeftRight,
  Buildings,
  ChalkboardTeacher,
  ChatCircleDots,
  Medal,
  RocketLaunch,
} from '@phosphor-icons/react'
import { useState, type ReactNode } from 'react'
import { DotPattern } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold, green } from '../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../shared/ui'
import { nextStepCopy, stageCallout, trainerStages, type TrainerStage } from './data'

const stageIcons: Record<string, ReactNode> = {
  'Top performer or content creator': <Medal size={20} weight="duotone" />,
  'From another industry': <ArrowsLeftRight size={20} weight="duotone" />,
  'New trainer': <RocketLaunch size={20} weight="duotone" />,
  'Veteran trainer': <ChalkboardTeacher size={20} weight="duotone" />,
  'Training institute': <Buildings size={20} weight="duotone" />,
}

const toneFrontClasses: Record<TrainerStage['tone'], string> = {
  cream: 'bg-[#F4F0E5] [border-top:3px_solid_#E6C258]',
  mint: 'bg-[#E3EFEC] [border-top:3px_solid_#1F7A70]',
  sage: 'bg-[#EBF3F0] [border-top:3px_solid_#1F7A70]',
  gold: 'bg-[#FBF3DB] [border-top:3px_solid_#E6C258]',
}

function StageFlipCard({
  stage,
  index,
  flipped,
  delayMs,
  onFlip,
}: {
  stage: TrainerStage
  index: number
  flipped: boolean
  delayMs: number
  onFlip: () => void
}) {
  const isCool = stage.tone === 'mint' || stage.tone === 'sage'
  const numLabel = String(index + 1).padStart(2, '0')
  const accentTextClass = isCool ? 'text-[#0A3D37]' : 'text-[#966E1B]'
  const badgeColor = isCool ? green : darkGold

  return (
    <button
      type="button"
      className="exp-card [font:inherit] text-[inherit] cursor-pointer border-0 bg-transparent p-0 w-full h-full grid [perspective:1200px]"
      onClick={onFlip}
      aria-expanded={flipped}
    >
      <span
        className="fin grid [transform-style:preserve-3d]"
        style={{ transform: `rotateY(${flipped ? 180 : 0}deg)`, transitionDelay: `${delayMs}ms` }}
      >
        <span
          className={`[grid-area:1_/_1] box-border rounded-[8px] pt-[20px] px-[20px] pb-[18px] flex flex-col [backface-visibility:hidden] [-webkit-backface-visibility:hidden] text-left ${toneFrontClasses[stage.tone]}`}
        >
          <span className="flex items-center justify-between gap-[10px]">
            <IconBadge size={40} radius={8} background="#FFFFFF" color={badgeColor}>
              {stageIcons[stage.title] ?? <Medal size={20} weight="duotone" />}
            </IconBadge>
            <span
              className={`inline-flex items-center gap-[6px] py-[4px] px-[10px] rounded-full bg-[rgba(255,255,255,0.84)] [border:1px_solid_rgba(10,61,55,0.09)] text-[12.5px] leading-[1.2] font-bold tabular-nums ${accentTextClass}`}
            >
              <span>{numLabel}</span>
            </span>
          </span>

          <strong className="mt-[15px] text-[19.5px] leading-[1.24] font-semibold tracking-[-0.018em] text-[#0A3D37] text-balance">
            {stage.title}
          </strong>
          <span className="mt-[7px] mx-0 mb-[14px] text-[15.5px] leading-[1.46] text-[#3F484A] text-pretty">
            {stage.text}
          </span>

          <span className="mt-auto pt-[12px] [border-top:1px_dashed_rgba(10,61,55,0.12)] flex items-center justify-between gap-[10px]">
            <span className={`text-[14px] leading-[1.3] font-semibold ${accentTextClass}`}>
              {nextStepCopy.flipCue}
            </span>
            <span
              className={`flip-cue-btn w-[28px] h-[28px] rounded-full bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.1)] inline-flex items-center justify-center flex-none ${accentTextClass}`}
              aria-hidden="true"
            >
              <ArrowsClockwise size={14} weight="duotone" />
            </span>
          </span>
        </span>

        <span
          aria-hidden={!flipped}
          className="[grid-area:1_/_1] box-border rounded-[8px] pt-[20px] px-[20px] pb-[18px] flex flex-col [backface-visibility:hidden] [-webkit-backface-visibility:hidden] text-left [transform:rotateY(180deg)] [background:linear-gradient(155deg,#0A3D37_0%,#062622_100%)] [border-top:3px_solid_#E6C258] text-[#FFFFFF]"
        >
          <span className="flex items-start justify-between gap-[10px]">
            <span>
              <span className="block text-[12px] font-bold tracking-[0.06em] text-[#E6C258] tabular-nums">
                {numLabel}
              </span>
              <strong className="block mt-[2px] text-[17px] leading-[1.24] font-semibold tracking-[-0.018em] text-[#FFFFFF]">
                {stage.title}
              </strong>
            </span>
            <span
              aria-hidden="true"
              className="w-[28px] h-[28px] rounded-full bg-[rgba(255,255,255,0.1)] [border:1px_solid_rgba(230,194,88,0.28)] text-[#E6C258] inline-flex items-center justify-center flex-none"
            >
              <ArrowsClockwise size={14} weight="duotone" />
            </span>
          </span>

          <span className="mt-[14px] flex flex-wrap gap-[7px] [align-content:flex-start]">
            {stage.nextSteps.map((step) => (
              <span
                key={step}
                className="inline-flex items-center gap-[6px] py-[5px] px-[10px] rounded-full bg-[rgba(255,255,255,0.1)] [border:1px_solid_rgba(230,194,88,0.28)] text-[13.5px] leading-[1.3] font-semibold text-[#FBF9F4]"
              >
                <span aria-hidden="true" className="flex-none w-[5px] h-[5px] rounded-full bg-[#E6C258]" />
                <span>{step}</span>
              </span>
            ))}
          </span>

          <span className="mt-auto pt-[11px] [border-top:1px_dashed_rgba(255,255,255,0.14)] flex items-center justify-between text-[13px] font-semibold text-[#E6DCC4]">
            <span>{stage.nextSteps.length} steps</span>
            <span className="text-[#E6C258]">{nextStepCopy.flipBack}</span>
          </span>
        </span>
      </span>
    </button>
  )
}

export default function TrainersNextStepDesktop() {
  const [flips, setFlips] = useState<Record<number, boolean>>({})
  const [bulkFlip, setBulkFlip] = useState(false)

  const allFlipped = trainerStages.every((_, idx) => Boolean(flips[idx]))

  function handleFlip(index: number) {
    setBulkFlip(false)
    setFlips((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  function handleToggleAll() {
    const next = !allFlipped
    setBulkFlip(true)
    const nextState: Record<number, boolean> = {}
    trainerStages.forEach((_, idx) => {
      nextState[idx] = next
    })
    setFlips(nextState)
  }

  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-y-[16px] gap-x-[28px]">
            <div className="max-w-[660px]">
              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
                {nextStepCopy.lead}
                <span className="text-[#1F7A70]">{nextStepCopy.highlight}</span>
              </h2>
              <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">
                {nextStepCopy.stageLabel}
              </p>
            </div>
            <div className="flex items-center gap-[10px] flex-wrap">
              <button
                type="button"
                className={`exp-toggle-all cursor-pointer inline-flex items-center gap-[8px] py-[8px] px-[16px] rounded-full [font-family:inherit] text-[14.5px] leading-[1.3] font-semibold ${
                  allFlipped
                    ? '[border:1px_solid_#0A3D37] bg-[#0A3D37] text-[#FFFFFF]'
                    : '[border:1px_solid_rgba(10,61,55,0.16)] bg-[#FFFFFF] text-[#0A3D37]'
                }`}
                onClick={handleToggleAll}
                aria-pressed={allFlipped}
              >
                <ArrowsClockwise
                  aria-hidden="true"
                  size={15}
                  weight="duotone"
                  className={`[transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1)] ${
                    allFlipped ? 'text-[#E6C258] [transform:rotate(180deg)]' : 'text-[#966E1B] [transform:rotate(0deg)]'
                  }`}
                />
                <span>{allFlipped ? nextStepCopy.showStages : nextStepCopy.seeSteps}</span>
              </button>
            </div>
          </div>
        </Reveal>

        <ul className="grid grid-cols-3 gap-4 @max-[1020px]/pg:grid-cols-2 @max-[600px]/pg:grid-cols-1 mt-[clamp(28px,2.8cqw,40px)] mx-0 mb-0 p-0">
          {trainerStages.map((stage, i) => (
            <li key={stage.title} className="list-none grid min-h-[248px]">
              <Reveal delay={Math.min(i * 0.04, 0.2)} y={14} className="grid h-full">
                <StageFlipCard
                  stage={stage}
                  index={i}
                  flipped={Boolean(flips[i])}
                  delayMs={bulkFlip ? Math.min(i * 36, 180) : 0}
                  onFlip={() => handleFlip(i)}
                />
              </Reveal>
            </li>
          ))}
          <li className="list-none grid min-h-[248px]">
            <Reveal delay={0.22} y={14} className="grid h-full">
              <div
                className="exp-req-card relative overflow-hidden box-border rounded-[8px] [background:linear-gradient(135deg,#FAF6EC_0%,#F4E9CB_100%)] [border:1px_solid_rgba(150,110,27,0.2)] [border-top:3px_solid_#E6C258] pt-[20px] px-[20px] pb-[18px] flex flex-col justify-between gap-[16px]"
              >
                <DotPattern color="rgba(150,110,27,0.14)" gap={20} opacity={0.5} />
                <div className="relative z-[1]">
                  <div className="flex items-center justify-between gap-[10px]">
                    <IconBadge size={40} radius={8} background="#FFFFFF" color={darkGold}>
                      <ChatCircleDots size={20} weight="duotone" />
                    </IconBadge>
                    <span className="inline-flex items-center py-[4px] px-[10px] rounded-full bg-[rgba(255,255,255,0.84)] [border:1px_solid_rgba(150,110,27,0.18)] text-[12.5px] leading-[1.2] font-bold text-[#966E1B] tabular-nums">
                      06
                    </span>
                  </div>
                  <h3 className="mt-[15px] mx-0 mb-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[19.5px] leading-[1.24] text-balance">
                    {stageCallout.title}
                  </h3>
                  <p className="mt-[7px] mx-0 mb-0 text-[15.5px] leading-[1.46] text-[#3F484A] text-pretty">
                    {stageCallout.text}
                  </p>
                </div>
                <a
                  href={stageCallout.href}
                  className="exp-req-cta relative z-[1] mt-auto inline-flex gap-[8px] items-center justify-center no-underline rounded-[8px] bg-[#0A3D37] text-[#FFFFFF] text-[15px] leading-[22px] font-semibold py-[11px] px-[16px]"
                >
                  <ChatCircleDots aria-hidden="true" size={17} weight="duotone" className="text-[#E6C258] flex-none" />
                  <span>{stageCallout.action}</span>
                  <ArrowIcon size={15} />
                </a>
              </div>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  )
}
