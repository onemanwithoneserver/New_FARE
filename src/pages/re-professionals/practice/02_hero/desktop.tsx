import { ArrowClockwise, CheckCircle, Checks, Clock, Play } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../../shared/AnimatedUI'
import { SmartLink } from '../../../../shared/SmartLink'
import { EASE } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero, jumpLinks, mockCall, mockCallScenarios } from './data'

function BubbleTail({ side, fill }: { side: 'left' | 'right'; fill: string }) {
  return side === 'left' ? (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 12"
      className="absolute top-0 -left-[9px] w-[10px] h-[12px] pointer-events-none block"
    >
      <path d="M10 0H1.8C0.6 0 0 1.2 0.8 2.1L10 12V0Z" fill={fill} />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 12"
      className="absolute top-0 -right-[9px] w-[10px] h-[12px] pointer-events-none block"
    >
      <path d="M0 0H8.2C9.4 0 10 1.2 9.2 2.1L0 12V0Z" fill={fill} />
    </svg>
  )
}

function TypingDots({ dark }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-[5px] py-[2px] px-0">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.16, ease: 'easeInOut' }}
          className={`w-[7px] h-[7px] rounded-full block ${(dark) ? "bg-[#0A3D37]" : "bg-[#E6DCC4]"}`}
        />
      ))}
    </span>
  )
}

export default function PracticeHeroDesktop() {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [step, setStep] = useState(1)
  const [choiceIdx, setChoiceIdx] = useState(0)

  const currentScenario = mockCallScenarios[scenarioIdx] ?? mockCallScenarios[0]
  const selectedChoice = currentScenario.replyChoices[choiceIdx] ?? currentScenario.replyChoices[0]

  useEffect(() => {
    if (step >= 4) return
    const delayMs = step === 1 ? 1100 : step === 2 ? 1200 : 1100
    const timer = window.setTimeout(() => {
      setStep((s) => Math.min(4, s + 1))
    }, delayMs)
    return () => window.clearTimeout(timer)
  }, [step, scenarioIdx, choiceIdx])

  const selectReply = (idx: number) => {
    setChoiceIdx(idx)
    setStep(2)
  }

  const nextQuestion = () => {
    setScenarioIdx((prev) => (prev + 1) % mockCallScenarios.length)
    setChoiceIdx(0)
    setStep(1)
  }

  const handlePrimaryAction = () => {
    if (step < 4) {
      setStep((s) => s + 1)
      return
    }
    nextQuestion()
  }

  return (
    <>
      <section className="p-0">
        <div
          className="zh thz w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
        >
          <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
          <div className="thb frh max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="min-w-0"
            >
              <p className="mt-0 mx-0 mb-[18px]">
                <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
              </p>
              <h1
                className="m-0 font-semibold tracking-[-0.02em] text-[clamp(34px,4.1cqw,58px)] leading-[1.07] text-[#FFFFFF] text-balance"
              >
                {hero.headlineLead}
                <BlurText delay={0.14} className="block text-[#E6C258]">
                  {hero.headlineHighlight}
                </BlurText>
              </h1>
              <p className="mt-[22px] mx-0 mb-[28px] max-w-[480px] text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty">
                {hero.intro}
              </p>
              <Button href={hero.cta.href} tone="gold">
                {hero.cta.label}
              </Button>
              <p className="mt-[18px] mx-0 mb-0 flex gap-[9px] items-center text-[16.5px] leading-[1.4] font-semibold text-[#E6C258]">
                <Clock aria-hidden="true" size={20} weight="duotone" className="text-[#E6C258] flex-none" />
                <span>{hero.durationNote}</span>
              </p>
            </motion.div>

            <motion.div
              className="pvi grid gap-[11px] min-w-0 bg-[rgba(6,38,34,0.42)] [border:1px_solid_rgba(255,255,255,0.12)] rounded-[8px] pt-[18px] px-[22px] pb-[16px]"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            >
              <div className="flex items-center justify-between gap-[10px] pb-[8px] [border-bottom:1px_solid_rgba(255,255,255,0.12)]">
                <span className="text-[13.5px] font-semibold text-[#E6C258] tracking-[0.02em]">
                  {mockCall.caption} · Step {step} / 4
                </span>
                <div className="flex items-center gap-[6px]">
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="inline-flex items-center gap-[5px] rounded-full [border:1px_solid_rgba(230,194,88,0.34)] bg-[rgba(230,194,88,0.14)] text-[#E6C258] text-[12.5px] font-semibold py-[4px] px-[10px] cursor-pointer"
                  >
                    <Play aria-hidden="true" size={12} weight="fill" />
                    <span>{step < 4 ? 'Next' : 'Start'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={nextQuestion}
                    aria-label="Replay conversation with a new question"
                    className="inline-flex items-center gap-[5px] rounded-full [border:1px_solid_rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.06)] text-[#E6DCC4] text-[12.5px] font-semibold py-[4px] px-[10px] cursor-pointer"
                  >
                    <ArrowClockwise aria-hidden="true" size={13} weight="bold" />
                    <span>Replay</span>
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {step >= 1 && (
                  <motion.div
                    key={`msg-buyer-1-${currentScenario.id}`}
                    initial={{ opacity: 0, x: -12, y: 6 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="relative m-0 ml-[6px] mr-auto bg-[#FFFFFF] rounded-[8px] rounded-tl-none w-fit max-w-[85%] pt-[10px] pr-[14px] pb-[8px] pl-[15px] text-[16.5px] leading-[1.4] font-semibold text-[#0A3D37] shadow-[0_2px_8px_-2px_rgba(4,24,22,0.22)]"
                  >
                    <BubbleTail side="left" fill="#FFFFFF" />
                    <p className="m-0">{currentScenario.question}</p>
                    <span className="mt-[3px] flex items-center justify-end text-[11px] leading-none font-medium text-[#5E7471] tabular-nums">
                      10:02
                    </span>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key={`typing-agent-${currentScenario.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative mt-0 mr-[6px] mb-0 ml-auto bg-[#3B8B82] rounded-[8px] rounded-tr-none py-[11px] px-[15px]"
                  >
                    <BubbleTail side="right" fill="#3B8B82" />
                    <TypingDots />
                  </motion.div>
                )}

                {step >= 2 && (
                  <motion.div
                    key={`msg-agent-${currentScenario.id}-${selectedChoice.id}`}
                    initial={{ opacity: 0, x: 12, y: 6 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="relative mt-0 mr-[6px] mb-0 ml-auto bg-[#61BEB4] rounded-[8px] rounded-tr-none w-fit max-w-[85%] pt-[10px] pr-[14px] pb-[8px] pl-[15px] text-[16.5px] leading-[1.4] font-semibold text-[#0A3D37] shadow-[0_2px_8px_-2px_rgba(4,24,22,0.22)]"
                  >
                    <BubbleTail side="right" fill="#61BEB4" />
                    <p className="m-0">{selectedChoice.agentText}</p>
                    <span className="mt-[3px] flex items-center justify-end gap-[4px] text-[11px] leading-none font-semibold text-[#0A3D37]/75 tabular-nums">
                      <span>10:02</span>
                      <Checks aria-hidden="true" size={14} weight="bold" className="text-[#0A3D37]" />
                    </span>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key={`typing-buyer-${currentScenario.id}-${selectedChoice.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative ml-[6px] mr-auto bg-[#EBF3F0] rounded-[8px] rounded-tl-none w-fit py-[11px] px-[15px]"
                  >
                    <BubbleTail side="left" fill="#EBF3F0" />
                    <TypingDots dark />
                  </motion.div>
                )}

                {step >= 3 && (
                  <motion.div
                    key={`msg-buyer-2-${currentScenario.id}-${selectedChoice.id}`}
                    initial={{ opacity: 0, x: -12, y: 6 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="relative m-0 ml-[6px] mr-auto bg-[#FFFFFF] rounded-[8px] rounded-tl-none w-fit max-w-[85%] pt-[10px] pr-[14px] pb-[8px] pl-[15px] text-[16.5px] leading-[1.4] font-semibold text-[#0A3D37] shadow-[0_2px_8px_-2px_rgba(4,24,22,0.22)]"
                  >
                    <BubbleTail side="left" fill="#FFFFFF" />
                    <p className="m-0">{selectedChoice.buyerReply}</p>
                    <span className="mt-[3px] flex items-center justify-end text-[11px] leading-none font-medium text-[#5E7471] tabular-nums">
                      10:03
                    </span>
                  </motion.div>
                )}

                {step >= 4 && (
                  <motion.div
                    key={`score-${currentScenario.id}-${selectedChoice.id}`}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.32, ease: EASE }}
                    className="mt-[4px] [background:linear-gradient(135deg,#E6C258_0%,#F1D47C_100%)] text-[#0A3D37] rounded-[8px] py-[14px] px-[18px] flex gap-[18px] items-center justify-between"
                  >
                    <span>
                      <strong className="block text-[18.5px] leading-[1.28] font-semibold tracking-[-0.018em]">
                        {selectedChoice.feedbackTitle}
                      </strong>
                      <span className="block mt-[2px] text-[15.5px] leading-[1.4] text-[#3B3410]">{selectedChoice.feedbackNote}</span>
                    </span>
                    <span className="text-[34px] leading-[1.1] font-semibold tracking-[-0.02em] tabular-nums">{selectedChoice.score}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-[8px] pt-[4px]">
                <span className="text-[12.5px] font-semibold text-[#B9DDD8]">Try response:</span>
                {currentScenario.replyChoices.map((choice, idx) => {
                  const active = choiceIdx === idx && step >= 2
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => selectReply(idx)}
                      className={`inline-flex items-center gap-[6px] rounded-full text-[12.5px] font-semibold py-[5px] px-[11px] cursor-pointer ${(active) ? "[border:1px_solid_#E6C258]" : "[border:1px_solid_rgba(255,255,255,0.18)]"} ${(active) ? "bg-[rgba(230,194,88,0.2)]" : "bg-[rgba(255,255,255,0.06)]"} ${(active) ? "text-[#E6C258]" : "text-[#FFFFFF]"}`}
                    >
                      <CheckCircle aria-hidden="true" size={13} weight={active ? 'fill' : 'regular'} />
                      <span>{choice.label}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="tds relative z-[2]">
        <div className="max-w-[1296px] my-0 mx-auto box-border">
          <nav
            className="pjp tdbx relative grid bg-[#FFFFFF] rounded-[8px] shadow-[0_4px_12px_-4px_rgba(6,38,34,0.06),0_22px_42px_-20px_rgba(6,38,34,0.18)]"
            aria-label="On this page"
          >
            {jumpLinks.map((item) => (
              <SmartLink key={item.href} href={item.href} className="block pt-[16px] px-[20px] pb-[15px] text-[#0A3D37] no-underline">
                <strong className="block text-[19.5px] leading-[1.28] font-semibold tracking-[-0.018em]">{item.title}</strong>
                <span className="text-[15px] leading-[1.4] text-[#966E1B] font-semibold">{item.subtitle}</span>
              </SmartLink>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}
