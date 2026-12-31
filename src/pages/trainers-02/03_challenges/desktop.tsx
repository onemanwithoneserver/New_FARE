import { CaretLeft, CaretRight, Quotes } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { DotPattern } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { EASE } from '../../../shared/theme'
import { Button } from '../../../shared/ui'
import { YoutubeLongPlayer } from '../../../shared/YoutubeVideoShowcase'
import { challenges, challengesCopy, type ChallengeIconKind, type ChallengesProps } from './data'

export function ChallengeGraphic({ kind, width = 32, height = 24 }: { kind: ChallengeIconKind; width?: number; height?: number }) {
  switch (kind) {
    case 'dots':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block flex-none">
          {[12, 30, 48, 66].flatMap((cx) => [
            <circle key={`t-${cx}`} cx={cx} cy="12" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.8" />,
            <circle key={`m-${cx}`} cx={cx} cy="30" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.8" />,
            <circle key={`b-${cx}`} cx={cx} cy="48" r="6.2" fill="currentColor" />,
          ])}
        </svg>
      )
    case 'pulse':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block flex-none">
          <path d="M6 40h12l7-24 9 32 7-14h6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M50 34h22" stroke="#D1A62B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="1 7" />
        </svg>
      )
    case 'bars':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block flex-none">
          <path d="M10 50h58" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="16" y="34" width="9" height="16" rx="2" fill="currentColor" fillOpacity="0.28" />
          <rect x="30" y="25" width="9" height="25" rx="2" fill="currentColor" fillOpacity="0.52" />
          <rect x="44" y="16" width="9" height="34" rx="2" fill="currentColor" fillOpacity="0.82" />
          <rect x="58" y="8" width="9" height="42" rx="2" fill="#E6C258" />
        </svg>
      )
    case 'stack':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block flex-none">
          <rect x="10" y="20" width="36" height="32" rx="3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M18 14h36v32M26 8h36v32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M18 31h20M18 40h12" stroke="#D1A62B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    case 'split':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block flex-none">
          <path d="M37 31V9A22 22 0 1 0 59 31H37Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M41 27V7A20 20 0 0 1 61 27H41Z" fill="#E6C258" stroke="#966E1B" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      )
  }
}

export default function TrainersChallengesDesktop({ active, onActive }: ChallengesProps) {
  const current = challenges[active] ?? challenges[0]

  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="mb-[26px] max-w-[820px]">
            <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
              {challengesCopy.title}
            </h2>
            <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">
              {challengesCopy.intro}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 @[920px]/pg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-[22px] items-center">
            <div className="flex flex-col justify-between gap-[16px] min-w-0">
              <ul role="group" aria-label="Trainer challenges" className="m-0 p-0 grid gap-[8px]">
                {challenges.map((item, i) => {
                  const selected = active === i
                  return (
                    <motion.li
                      key={item.title}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.15 }}
                      transition={{ duration: 0.32, delay: i * 0.04, ease: EASE }}
                      className="list-none"
                    >
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onActive(i)}
                        className={`group relative overflow-hidden [font:inherit] cursor-pointer border-0 w-full text-left rounded-[8px] py-[12px] px-[14px] flex items-center justify-between gap-[12px] [transition:background-color_0.2s_ease,color_0.2s_ease,transform_0.2s_ease] ${
                          selected ? 'text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#0A3D37] hover:bg-[#FAF6EC] hover:translate-x-[2px]'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="trainer02-challenge-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-[8px] bg-[#0A3D37] z-0"
                          />
                        )}
                        <span className="relative z-[1] flex items-center gap-[11px] min-w-0">
                          <span
                            className={`text-[12px] font-bold tabular-nums flex-none ${
                              selected ? 'text-[#E6C258]' : 'text-[#966E1B]'
                            }`}
                          >
                            0{i + 1}
                          </span>
                          <ChallengeGraphic kind={item.icon} />
                          <span className="text-[16px] leading-[1.3] font-semibold truncate">
                            {item.title}
                          </span>
                        </span>
                        <CaretRight
                          aria-hidden="true"
                          size={15}
                          weight="bold"
                          className={`relative z-[1] flex-none [transition:transform_0.2s_ease] group-hover:translate-x-[2px] ${
                            selected ? 'text-[#E6C258]' : 'text-[#5E7471]'
                          }`}
                        />
                      </button>
                    </motion.li>
                  )
                })}
              </ul>

              <div
                aria-live="polite"
                className="flex-1 [background:linear-gradient(135deg,#062622_0%,#0A3D37_58%,#11524A_100%)] rounded-[8px] p-[clamp(20px,2.4cqw,28px)] flex flex-col justify-between gap-[16px] box-border relative overflow-hidden"
              >
                <DotPattern opacity={0.28} />

                <div className="relative z-[1] flex items-center justify-between gap-[12px]">
                  <span className="text-[#E6C258] text-[14px] font-semibold tracking-[0.02em] tabular-nums">
                    0{active + 1} · {current.title}
                  </span>

                  <div className="flex items-center gap-[8px]">
                    <button
                      type="button"
                      aria-label="Previous challenge"
                      disabled={active === 0}
                      onClick={() => onActive(Math.max(0, active - 1))}
                      className={`lost-nav-btn w-[32px] h-[32px] rounded-full border-0 bg-[rgba(255,255,255,0.12)] text-[#FFFFFF] inline-flex items-center justify-center p-0 ${
                        active === 0 ? 'cursor-default opacity-[0.35]' : 'cursor-pointer opacity-[1]'
                      }`}
                    >
                      <CaretLeft size={15} weight="bold" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next challenge"
                      disabled={active === challenges.length - 1}
                      onClick={() => onActive(Math.min(challenges.length - 1, active + 1))}
                      className={`lost-nav-btn w-[32px] h-[32px] rounded-full border-0 bg-[rgba(255,255,255,0.12)] text-[#FFFFFF] inline-flex items-center justify-center p-0 ${
                        active === challenges.length - 1 ? 'cursor-default opacity-[0.35]' : 'cursor-pointer opacity-[1]'
                      }`}
                    >
                      <CaretRight size={15} weight="bold" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className="relative z-[1] pl-[16px] [border-left:3px_solid_#E6C258]"
                  >
                    <Quotes
                      aria-hidden="true"
                      size={36}
                      weight="duotone"
                      className="absolute top-[-4px] right-0 text-[rgba(230,194,88,0.16)] pointer-events-none"
                    />
                    <p className="m-0 pr-[32px] text-[#FFFFFF] font-semibold tracking-[-0.02em] text-[clamp(20px,2.1cqw,28px)] leading-[1.2] text-balance">
                      {current.quote}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-[1] flex items-center gap-[6px]">
                  {challenges.map((c, idx) => (
                    <button
                      key={c.title}
                      type="button"
                      aria-label={c.title}
                      onClick={() => onActive(idx)}
                      className={`h-[5px] border-0 rounded-full cursor-pointer [transition:width_0.25s_ease,background-color_0.25s_ease] ${
                        active === idx ? 'w-[28px] bg-[#E6C258]' : 'w-[8px] bg-[rgba(255,255,255,0.28)]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="flex min-w-0"
              >
                <YoutubeLongPlayer title={current.title} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="mt-[22px] mx-0 mb-0 bg-[#EBF3F0] rounded-[8px] pt-[24px] px-[clamp(22px,3cqw,40px)] pb-[22px] flex flex-wrap gap-y-[18px] gap-x-[32px] items-center justify-between"
          >
            <p className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(22px,2cqw,28px)] leading-[1.12] text-balance">
              {challengesCopy.calloutLead}
              <span className="text-[#966E1B]">{challengesCopy.calloutHighlight}</span>
            </p>
            <Button href={challengesCopy.calloutHref}>{challengesCopy.calloutAction}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
