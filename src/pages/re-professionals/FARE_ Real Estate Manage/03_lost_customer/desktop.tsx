import { ArrowsClockwise, CaretLeft, CaretRight, MapPin, PhoneCall, Quotes, Scales, SealCheck, User, UsersThree } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { DotPattern } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { EASE, gold } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { stages, type LostProps } from './data'
import { LostSection } from './parts'

const stageIcons = [UsersThree, PhoneCall, ArrowsClockwise, MapPin, Scales, SealCheck]

export default function LostCustomerDesktop({ stage, onStage }: LostProps) {
  const active = stages[stage]
  const ActiveIcon = stageIcons[stage] ?? UsersThree
  const totalBuyers = active.talking + active.lost
  const talkingPct = totalBuyers > 0 ? Math.round((active.talking / totalBuyers) * 100) : 0

  return (
    <LostSection>
      <Reveal delay={0.04}>
        <div className="zpw grid mt-[clamp(28px,2.8cqw,42px)] items-stretch">
          <ul
            aria-label="Sales stages"
            className="m-0 p-0 [border-bottom:1px_solid_rgba(10,61,55,0.14)] self-start"
          >
            {stages.map(({ name, talking, lost }, i) => {
              const StageIcon = stageIcons[i] ?? UsersThree
              const isSelected = stage === i
              return (
                <li key={name} className="list-none">
                  <button
                    type="button"
                    className={`zt relative overflow-hidden [font:inherit] cursor-pointer border-0 [border-top:1px_solid_rgba(10,61,55,0.14)] bg-transparent text-[#0A3D37] w-full text-left py-[14px] px-[14px] text-[clamp(17px,1.32cqw,19px)] leading-[1.26] font-semibold tracking-[-0.018em] flex items-center justify-between gap-[10px] ${(isSelected) ? "rounded-[4px]" : "rounded-none"}`}
                    onClick={() => onStage(i)}
                    aria-pressed={isSelected}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="re-lost-stage-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-[4px] [background:linear-gradient(135deg,#E6C258_0%,#F1D378_100%)] z-0"
                      />
                    )}
                    <span className="relative z-[1] flex items-center gap-[10px] min-w-0">
                      <span
                        className={`text-[12px] font-bold tabular-nums ${(isSelected) ? "text-[#0A3D37]" : "text-[#966E1B]"} ${(isSelected) ? "opacity-[0.85]" : "opacity-[0.72]"}`}
                      >
                        0{i + 1}
                      </span>
                      <StageIcon
                        aria-hidden="true"
                        size={19}
                        weight="duotone"
                        className={`flex-none ${(isSelected) ? "text-[#0A3D37]" : "text-[#966E1B]"}`}
                      />
                      <span className="overflow-hidden text-ellipsis whitespace-nowrap">{name}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative z-[1] inline-flex items-center gap-[5px] text-[12.5px] font-bold tabular-nums flex-none ${(isSelected) ? "text-[#0A3D37]" : "text-[#966E1B]"}`}
                    >
                      <span>{talking}</span>
                      <span className="opacity-[0.45]">/</span>
                      <span>-{lost}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div
            aria-live="polite"
            className="[background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] [border:1px_solid_rgba(10,61,55,0.18)] [border-top:3px_solid_#E6C258] rounded-[8px] p-[clamp(28px,3.6cqw,46px)] flex flex-col justify-between gap-[28px] box-border relative overflow-hidden"
          >
            <DotPattern opacity={0.34} />

            <div className="relative z-[1] flex items-center justify-between gap-[12px]">
              <div className="flex items-center gap-[12px]">
                <IconBadge
                  size={40}
                  radius={8}
                  background="rgba(255,255,255,0.12)"
                  borderColor="rgba(230,194,88,0.34)"
                  color={gold}
                >
                  <ActiveIcon aria-hidden="true" size={20} weight="duotone" />
                </IconBadge>
                <span
                  className="text-[#E6C258] text-[15.5px] font-semibold tracking-[0.02em]"
                >
                  {active.name}
                </span>
              </div>

              <div className="flex items-center gap-[8px]">
                <button
                  type="button"
                  aria-label="Previous stage"
                  disabled={stage === 0}
                  onClick={() => onStage(Math.max(0, stage - 1))}
                  className={`lost-nav-btn w-[34px] h-[34px] rounded-full [border:1px_solid_rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] text-[#FFFFFF] inline-flex items-center justify-center p-0 ${(stage === 0) ? "cursor-default" : "cursor-pointer"} ${(stage === 0) ? "opacity-[0.35]" : "opacity-[1]"}`}
                >
                  <CaretLeft size={16} weight="bold" />
                </button>
                <button
                  type="button"
                  aria-label="Next stage"
                  disabled={stage === stages.length - 1}
                  onClick={() => onStage(Math.min(stages.length - 1, stage + 1))}
                  className={`lost-nav-btn w-[34px] h-[34px] rounded-full [border:1px_solid_rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] text-[#FFFFFF] inline-flex items-center justify-center p-0 ${(stage === stages.length - 1) ? "cursor-default" : "cursor-pointer"} ${(stage === stages.length - 1) ? "opacity-[0.35]" : "opacity-[1]"}`}
                >
                  <CaretRight size={16} weight="bold" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 10, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(2px)' }}
                transition={{ duration: 0.26, ease: EASE }}
                className="relative z-[1] flex flex-col gap-[28px]"
              >
                <div className="relative pl-[18px] [border-left:3px_solid_#E6C258]">
                  <Quotes
                    aria-hidden="true"
                    size={48}
                    weight="duotone"
                    className="absolute top-[-6px] right-0 text-[rgba(230,194,88,0.16)] pointer-events-none"
                  />
                  <p
                    className="m-0 pr-[42px] text-[#FFFFFF] font-semibold tracking-[-0.02em] text-[clamp(26px,3cqw,42px)] leading-[1.13] text-balance"
                  >
                    {active.quote}
                  </p>
                </div>

                <div>
                  <span aria-hidden="true" className="flex flex-wrap gap-[8px]">
                    {Array.from({ length: active.talking }, (_, i) => (
                      <motion.span
                        key={`talking-${i}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, delay: i * 0.025, ease: EASE }}
                        className="w-[30px] h-[30px] rounded-full bg-[#1F7A70] [border:1px_solid_#6EC5BC] text-[#FFFFFF] inline-flex items-center justify-center"
                      >
                        <User size={15} weight="fill" />
                      </motion.span>
                    ))}
                    {Array.from({ length: active.lost }, (_, i) => (
                      <motion.span
                        key={`lost-${i}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, delay: (active.talking + i) * 0.025, ease: EASE }}
                        className="w-[30px] h-[30px] rounded-full box-border bg-[rgba(230,194,88,0.16)] [border:1.5px_dashed_#E6C258] text-[#E6C258] inline-flex items-center justify-center"
                      >
                        <User size={15} weight="duotone" />
                      </motion.span>
                    ))}
                  </span>

                  <div
                    aria-hidden="true"
                    className="mt-[14px] h-[6px] rounded-full bg-[rgba(230,194,88,0.28)] overflow-hidden"
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${talkingPct}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="h-full rounded-full bg-[#5BB7AD]"
                    />
                  </div>

                  <p className="mt-[12px] mx-0 mb-0 text-[17.5px] leading-[1.45] text-[#E6DCC4]">
                    {active.talking} still talking to you. <span className="text-[#E6C258] font-semibold">{active.lost} lost at this stage.</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </LostSection>
  )
}
