import { ArrowsClockwise, CaretLeft, CaretRight, MapPin, PhoneCall, Quotes, Scales, SealCheck, UsersThree } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { DotPattern } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { EASE, gold } from '../../../shared/theme'
import { IconBadge } from '../../../shared/ui'
import { YoutubeShortPlayer } from '../../../shared/YoutubeVideoShowcase'
import { stages, type LostProps } from './data'
import { LostSection } from './parts'

const stageIcons = [UsersThree, PhoneCall, ArrowsClockwise, MapPin, Scales, SealCheck]

export default function LostCustomerDesktop({ stage, onStage }: LostProps) {
  const active = stages[stage]
  const ActiveIcon = stageIcons[stage] ?? UsersThree

  return (
    <LostSection>
      <Reveal delay={0.04}>
        <div className="grid grid-cols-1 @[920px]/pg:grid-cols-[minmax(0,1.28fr)_minmax(0,0.72fr)] gap-[24px] mt-[clamp(28px,2.8cqw,42px)] items-stretch">
          <div className="flex flex-col justify-between gap-[18px] min-w-0">
            <ul
              aria-label="Sales stages"
              className="m-0 p-0 [border-bottom:1px_solid_rgba(10,61,55,0.14)]"
            >
              {stages.map(({ name, talking, lost }, i) => {
                const StageIcon = stageIcons[i] ?? UsersThree
                const isSelected = stage === i
                return (
                  <li key={name} className="list-none">
                    <button
                      type="button"
                      className={`zt relative overflow-hidden [font:inherit] cursor-pointer border-0 [border-top:1px_solid_rgba(10,61,55,0.14)] bg-transparent text-[#0A3D37] w-full text-left py-[13px] px-[14px] text-[clamp(16.5px,1.28cqw,18.5px)] leading-[1.26] font-semibold tracking-[-0.018em] flex items-center justify-between gap-[10px] ${isSelected ? 'rounded-[4px]' : 'rounded-none'}`}
                      onClick={() => onStage(i)}
                      aria-pressed={isSelected}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="home02-lost-stage-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-[4px] [background:linear-gradient(135deg,#E6C258_0%,#F1D378_100%)] z-0"
                        />
                      )}
                      <span className="relative z-[1] flex items-center gap-[10px] min-w-0">
                        <span
                          className={`text-[12px] font-bold tabular-nums ${isSelected ? 'text-[#0A3D37] opacity-[0.85]' : 'text-[#966E1B] opacity-[0.72]'}`}
                        >
                          0{i + 1}
                        </span>
                        <StageIcon
                          aria-hidden="true"
                          size={19}
                          weight="duotone"
                          className={`flex-none ${isSelected ? 'text-[#0A3D37]' : 'text-[#966E1B]'}`}
                        />
                        <span className="overflow-hidden text-ellipsis whitespace-nowrap">{name}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`relative z-[1] inline-flex items-center gap-[5px] text-[12.5px] font-bold tabular-nums flex-none ${isSelected ? 'text-[#0A3D37]' : 'text-[#966E1B]'}`}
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
              className="flex-1 [background:linear-gradient(135deg,#062622_0%,#0A3D37_56%,#11524A_100%)] [border:1px_solid_rgba(10,61,55,0.18)] [border-top:3px_solid_#E6C258] rounded-[8px] p-[clamp(20px,2.4cqw,28px)] flex flex-col justify-between gap-[18px] box-border relative overflow-hidden"
            >
              <DotPattern opacity={0.28} />

              <div className="relative z-[1] flex items-center justify-between gap-[12px]">
                <div className="flex items-center gap-[10px]">
                  <IconBadge
                    size={36}
                    radius={8}
                    background="rgba(255,255,255,0.12)"
                    borderColor="rgba(230,194,88,0.34)"
                    color={gold}
                  >
                    <ActiveIcon aria-hidden="true" size={18} weight="duotone" />
                  </IconBadge>
                  <span className="text-[#E6C258] text-[15px] font-semibold tracking-[0.02em]">
                    0{stage + 1} · {active.name}
                  </span>
                </div>

                <div className="flex items-center gap-[8px]">
                  <button
                    type="button"
                    aria-label="Previous stage"
                    disabled={stage === 0}
                    onClick={() => onStage(Math.max(0, stage - 1))}
                    className={`lost-nav-btn w-[32px] h-[32px] rounded-full [border:1px_solid_rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] text-[#FFFFFF] inline-flex items-center justify-center p-0 ${stage === 0 ? 'cursor-default opacity-[0.35]' : 'cursor-pointer opacity-[1]'}`}
                  >
                    <CaretLeft size={15} weight="bold" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next stage"
                    disabled={stage === stages.length - 1}
                    onClick={() => onStage(Math.min(stages.length - 1, stage + 1))}
                    className={`lost-nav-btn w-[32px] h-[32px] rounded-full [border:1px_solid_rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] text-[#FFFFFF] inline-flex items-center justify-center p-0 ${stage === stages.length - 1 ? 'cursor-default opacity-[0.35]' : 'cursor-pointer opacity-[1]'}`}
                  >
                    <CaretRight size={15} weight="bold" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="relative z-[1] flex flex-col gap-[14px]"
                >
                  <div className="relative pl-[16px] [border-left:3px_solid_#E6C258]">
                    <Quotes
                      aria-hidden="true"
                      size={36}
                      weight="duotone"
                      className="absolute top-[-4px] right-0 text-[rgba(230,194,88,0.16)] pointer-events-none"
                    />
                    <p className="m-0 pr-[30px] text-[#FFFFFF] font-semibold tracking-[-0.02em] text-[clamp(20px,2.1cqw,28px)] leading-[1.2] text-balance">
                      {active.quote}
                    </p>
                  </div>

                  <p className="m-0 text-[16px] leading-[1.45] text-[#E6DCC4]">
                    {active.talking} still talking to you.{' '}
                    <span className="text-[#E6C258] font-semibold">{active.lost} lost at this stage.</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-stretch justify-center min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: EASE }}
                className="w-full max-w-[320px] @[920px]/pg:max-w-none flex"
              >
                <YoutubeShortPlayer
                  title={`Why buyers drop at ${active.name}`}
                  aspectClassName="h-full min-h-[360px] @[920px]/pg:min-h-0"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </LostSection>
  )
}
