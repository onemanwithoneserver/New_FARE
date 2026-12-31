import { ArrowsClockwise, CaretLeft, CaretRight, MapPin, PhoneCall, Quotes, Scales, SealCheck, UsersThree } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { DotPattern } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { EASE } from '../../../shared/theme'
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
        <div className="grid grid-cols-1 @[720px]/pg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @[1020px]/pg:grid-cols-[minmax(0,0.88fr)_minmax(0,0.92fr)_210px] gap-[18px] mt-[clamp(28px,2.8cqw,42px)] items-stretch">
          <ul aria-label="Sales stages" className="m-0 p-0 grid gap-[8px] content-between">
            {stages.map(({ name, talking, lost }, i) => {
              const StageIcon = stageIcons[i] ?? UsersThree
              const isSelected = stage === i
              return (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.32, delay: i * 0.04, ease: EASE }}
                  className="list-none flex"
                >
                  <button
                    type="button"
                    className={`group relative overflow-hidden [font:inherit] cursor-pointer border-0 w-full text-left rounded-[8px] py-[12px] px-[14px] text-[clamp(15.5px,1.15cqw,16.5px)] leading-[1.28] font-semibold tracking-[-0.014em] flex items-center justify-between gap-[10px] [transition:background-color_0.2s_ease,color_0.2s_ease,transform_0.2s_ease] ${
                      isSelected ? 'text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#0A3D37] hover:bg-[#FAF6EC] hover:translate-x-[2px]'
                    }`}
                    onClick={() => onStage(i)}
                    aria-pressed={isSelected}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="home02-lost-stage-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-[8px] bg-[#0A3D37] z-0"
                      />
                    )}
                    <span className="relative z-[1] flex items-center gap-[10px] min-w-0">
                      <span
                        className={`text-[12px] font-bold tabular-nums flex-none ${
                          isSelected ? 'text-[#E6C258]' : 'text-[#966E1B]'
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <StageIcon
                        aria-hidden="true"
                        size={18}
                        weight="duotone"
                        className={`flex-none ${isSelected ? 'text-[#E6C258]' : 'text-[#966E1B]'}`}
                      />
                      <span className="overflow-hidden text-ellipsis whitespace-nowrap">{name}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative z-[1] inline-flex items-center gap-[4px] text-[12px] font-bold tabular-nums flex-none ${
                        isSelected ? 'text-[#E6C258]' : 'text-[#5E7471]'
                      }`}
                    >
                      <span>{talking}</span>
                      <span className="opacity-[0.5]">/</span>
                      <span>-{lost}</span>
                    </span>
                  </button>
                </motion.li>
              )
            })}
          </ul>

          <div
            aria-live="polite"
            className="[background:linear-gradient(135deg,#062622_0%,#0A3D37_58%,#11524A_100%)] rounded-[8px] p-[clamp(20px,2.2cqw,28px)] flex flex-col justify-between gap-[18px] box-border relative overflow-hidden min-w-0"
          >
            <DotPattern opacity={0.28} />

            <div className="relative z-[1] flex items-center justify-between gap-[12px]">
              <span className="inline-flex items-center gap-[8px] text-[#E6C258] text-[14px] font-semibold tracking-[0.02em] tabular-nums">
                <ActiveIcon aria-hidden="true" size={18} weight="duotone" />
                <span>
                  0{stage + 1} · {active.name}
                </span>
              </span>

              <div className="flex items-center gap-[8px]">
                <button
                  type="button"
                  aria-label="Previous stage"
                  disabled={stage === 0}
                  onClick={() => onStage(Math.max(0, stage - 1))}
                  className={`lost-nav-btn w-[32px] h-[32px] rounded-full border-0 bg-[rgba(255,255,255,0.12)] text-[#FFFFFF] inline-flex items-center justify-center p-0 ${
                    stage === 0 ? 'cursor-default opacity-[0.35]' : 'cursor-pointer opacity-[1]'
                  }`}
                >
                  <CaretLeft size={15} weight="bold" />
                </button>
                <button
                  type="button"
                  aria-label="Next stage"
                  disabled={stage === stages.length - 1}
                  onClick={() => onStage(Math.min(stages.length - 1, stage + 1))}
                  className={`lost-nav-btn w-[32px] h-[32px] rounded-full border-0 bg-[rgba(255,255,255,0.12)] text-[#FFFFFF] inline-flex items-center justify-center p-0 ${
                    stage === stages.length - 1 ? 'cursor-default opacity-[0.35]' : 'cursor-pointer opacity-[1]'
                  }`}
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
                  <p className="m-0 pr-[28px] text-[#FFFFFF] font-semibold tracking-[-0.02em] text-[clamp(21px,2cqw,28px)] leading-[1.2] text-balance">
                    {active.quote}
                  </p>
                </div>

                <p className="m-0 text-[15.5px] leading-[1.45] text-[#E6DCC4]">
                  {active.talking} still talking to you.{' '}
                  <span className="text-[#E6C258] font-semibold">{active.lost} lost at this stage.</span>
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-[1] flex items-center gap-[6px]">
              {stages.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  aria-label={s.name}
                  onClick={() => onStage(idx)}
                  className={`h-[5px] border-0 rounded-full cursor-pointer [transition:width_0.25s_ease,background-color_0.25s_ease] ${
                    stage === idx ? 'w-[28px] bg-[#E6C258]' : 'w-[8px] bg-[rgba(255,255,255,0.28)]'
                  }`}
                />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="@[720px]/pg:@max-[1019px]/pg:col-span-2 @[1020px]/pg:col-span-1 flex items-center justify-center"
            >
              <YoutubeShortPlayer title={`Why buyers drop at ${active.name}`} />
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </LostSection>
  )
}
