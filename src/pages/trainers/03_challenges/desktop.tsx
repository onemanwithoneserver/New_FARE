import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from '../../../shared/motion'
import { EASE } from '../../../shared/theme'
import { Button } from '../../../shared/ui'
import { challenges, challengesCopy, type ChallengeIconKind, type ChallengesProps } from './data'

export function ChallengeGraphic({ kind, width = 74, height = 56 }: { kind: ChallengeIconKind; width?: number; height?: number }) {
  switch (kind) {
    case 'dots':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block">
          {[12, 30, 48, 66].flatMap((cx) => [
            <circle key={`t-${cx}`} cx={cx} cy="12" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />,
            <circle key={`m-${cx}`} cx={cx} cy="30" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />,
            <circle key={`b-${cx}`} cx={cx} cy="48" r="6.2" fill="currentColor" />,
          ])}
        </svg>
      )
    case 'pulse':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block">
          <path d="M6 40h12l7-24 9 32 7-14h6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M50 34h22" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="1 7" />
        </svg>
      )
    case 'bars':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block">
          <path d="M10 50h58" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
          <rect x="16" y="34" width="9" height="16" rx="2" fill="currentColor" fillOpacity="0.28" />
          <rect x="30" y="25" width="9" height="25" rx="2" fill="currentColor" fillOpacity="0.52" />
          <rect x="44" y="16" width="9" height="34" rx="2" fill="currentColor" fillOpacity="0.82" />
          <rect x="58" y="8" width="9" height="42" rx="2" fill="#E6C258" />
        </svg>
      )
    case 'stack':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block">
          <rect x="10" y="20" width="36" height="32" rx="3" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M18 14h36v32M26 8h36v32" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M18 31h20M18 40h12" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    case 'split':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} className="block">
          <path d="M37 31V9A22 22 0 1 0 59 31H37Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M41 27V7A20 20 0 0 1 61 27H41Z" fill="#E6C258" stroke="#966E1B" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
  }
}

export default function TrainersChallengesDesktop({ active, onActive }: ChallengesProps) {
  const current = challenges[active] ?? challenges[0]
  return (
    <section className="probwrap pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="mb-[26px] max-w-[820px]">
            <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{challengesCopy.title}</h2>
            <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{challengesCopy.intro}</p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="prob-wide">
            <div className="bg-[#FFFFFF] rounded-[8px] box-border overflow-hidden">
              <div aria-hidden="true" className="h-[4px] [background:linear-gradient(90deg,#E6C258_0%,#F1E2B0_60%,#FFFFFF_100%)]" />
              <div className="p-[clamp(20px,2.6cqw,34px)]">
                <h3 className="mt-0 mx-0 mb-[18px] font-semibold tracking-[-0.018em] text-[19.5px] leading-[1.28] text-[#1D1D1F]">
                  {challengesCopy.tapHeading}
                </h3>
                <div role="group" aria-label="Trainer challenges" className="grid grid-cols-2 @[640px]/pg:grid-cols-3 @[960px]/pg:grid-cols-5 gap-[10px]">
                  {challenges.map((item, i) => {
                    const selected = active === i
                    return (
                      <button
                        key={item.title}
                        type="button"
                        className={`prob-tab relative overflow-hidden [font:inherit] cursor-pointer border-0 rounded-[8px] pt-[20px] px-[10px] pb-[16px] bg-[#F8F5EC] flex flex-col items-center gap-[14px] text-center ${(selected) ? "text-[#FFFFFF]" : "text-[#0A3D37]"} ${(selected) ? "shadow-[0_12px_26px_-14px_rgba(6,38,34,0.34)]" : "shadow-none"}`}
                        aria-pressed={selected}
                        onClick={() => onActive(i)}
                      >
                        {selected && (
                          <motion.span
                            layoutId="trainer-challenge-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-[8px] bg-[#0A3D37] z-0"
                          />
                        )}
                        <span className="relative z-[1]">
                          <ChallengeGraphic kind={item.icon} />
                        </span>
                        <span className="relative z-[1] text-[clamp(14px,1.12cqw,16px)] leading-[1.3] font-semibold">{item.title}</span>
                      </button>
                    )
                  })}
                </div>
                <div
                  aria-live="polite"
                  className="mt-[16px] bg-[#F4F0E5] rounded-[8px] p-[clamp(22px,2.6cqw,34px)] min-h-[118px] box-border flex items-center"
                >
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={current.title}
                      initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -6, filter: 'blur(2px)' }}
                      transition={{ duration: 0.24, ease: EASE }}
                      className="m-0 text-[#0A3D37] font-semibold tracking-[-0.02em] text-[clamp(24px,2.5cqw,34px)] leading-[1.12] text-balance"
                    >
                      {current.quote}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <div
            className="mt-[22px] mx-0 mb-0 bg-[#EBF3F0] [border-top:3px_solid_#E6C258] rounded-[8px] pt-[24px] px-[clamp(22px,3cqw,40px)] pb-[22px] flex flex-wrap gap-y-[18px] gap-x-[32px] items-center justify-between"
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
