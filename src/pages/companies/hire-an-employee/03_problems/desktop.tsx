import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { hiringProblems, problemsHeader, type HiringProblemId, type ProblemsProps } from './data'

export function ProblemGraphic({ id, large = false }: { id: HiringProblemId; large?: boolean }) {
  const h = large ? 62 : 58
  if (id === 'few') {
    const w = large ? 99 : 93
    return (
      <svg aria-hidden="true" viewBox="0 0 96 60" width={w} height={h} className="block">
        {[12, 30, 48, 66, 84].map((cx) => (
          <circle key={`r1-${cx}`} cx={cx} cy="12" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />
        ))}
        {[12, 30, 48, 66, 84].map((cx) => (
          <circle key={`r2-${cx}`} cx={cx} cy="30" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />
        ))}
        <circle cx="12" cy="48" r="6.2" fill="currentColor" />
        <circle cx="30" cy="48" r="6.2" fill="currentColor" />
        {[48, 66, 84].map((cx) => (
          <circle key={`r3-${cx}`} cx={cx} cy="48" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />
        ))}
      </svg>
    )
  }

  const w = large ? 81 : 75
  if (id === 'wrong') {
    return (
      <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} className="block">
        <rect x="8" y="10" width="26" height="26" rx="4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="56" cy="36" r="14" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M38 23h6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="2 5" />
      </svg>
    )
  }
  if (id === 'noshows') {
    return (
      <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} className="block">
        <rect x="12" y="12" width="54" height="40" rx="5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M12 24h54M26 6v10M52 6v10" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M32 33l14 12M46 33L32 45" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    )
  }
  if (id === 'paper') {
    return (
      <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} className="block">
        <path d="M20 6h28l12 12v36H20z" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M48 6v12h12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path
          d="M39 23l3.5 7 7.5 1-5.5 5 1.5 7.5-7-3.8-7 3.8 1.5-7.5-5.5-5 7.5-1z"
          stroke="#D1A62B"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    )
  }
  if (id === 'interview') {
    return (
      <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} className="block">
        <path d="M10 10h40v26H28l-10 9v-9h-8z" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M20 20h20M20 27h12" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M60 24v24M54 42l6 7 6-7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 78 60" width={w} height={h} className="block">
      <path d="M14 8h30v44H14z" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M50 30h20M62 22l9 8-9 8" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="37" cy="31" r="2.2" fill="currentColor" />
    </svg>
  )
}

export default function HireEmployeeProblemsDesktop({ selected, onSelect }: ProblemsProps) {
  const active = hiringProblems[selected] ?? hiringProblems[0]
  const helpDisplay = active.id === 'few' ? `${problemsHeader.helpPrefix}${active.help}` : `${problemsHeader.helpPrefix}${active.help.charAt(0).toLowerCase()}${active.help.slice(1)}`

  return (
    <section id="stuck" className="probwrap pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="flex flex-wrap gap-y-[12px] gap-x-[64px] items-end justify-between mb-[26px]">
            <div className="flex-[1_1_460px] max-w-[820px]">
              <h2
                className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
              >
                {problemsHeader.title}
              </h2>
              <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{problemsHeader.subtitle}</p>
            </div>
          </div>

          <div
            className="bg-[#FFFFFF] rounded-[8px] box-border overflow-hidden"
          >
            <div aria-hidden="true" className="h-[4px] [background:linear-gradient(90deg,#E6C258_0%,#F1E2B0_60%,#FFFFFF_100%)]" />
            <div className="p-[clamp(20px,2.6cqw,34px)]">
              <h3 className="mt-0 mx-0 mb-[18px] font-semibold tracking-[-0.018em] text-[20px] leading-[1.28] text-[#1D1D1F]">
                {problemsHeader.tapPrompt}
              </h3>
              <div role="group" aria-label="Hiring problems" className="six grid gap-[10px]">
                {hiringProblems.map((problem, i) => {
                  const isActive = i === selected
                  return (
                    <button
                      key={problem.id}
                      type="button"
                      className={`prob-tab [font:inherit] cursor-pointer border-0 rounded-[8px] pt-[20px] px-[8px] pb-[16px] flex flex-col items-center gap-[14px] [transition:background_0.2s,color_0.2s] ${(isActive) ? "bg-[#0A3D37]" : "bg-[#F8F5EC]"} ${(isActive) ? "text-[#FFFFFF]" : "text-[#0A3D37]"} ${(isActive) ? "shadow-[0_12px_26px_-14px_rgba(6,38,34,0.34)]" : "shadow-none"}`}
                      aria-pressed={isActive}
                      onClick={() => onSelect(i)}
                    >
                      <ProblemGraphic id={problem.id} />
                      <span className="text-[clamp(14.5px,1.15cqw,16.5px)] leading-[1.3] font-semibold text-center">
                        {problem.title}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div
                aria-live="polite"
                className="mt-[16px] bg-[#F4F0E5] rounded-[8px] p-[clamp(22px,2.6cqw,34px)] min-h-[150px] box-border flex items-center"
              >
                <div className="grid gap-[14px]">
                  <p
                    className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(25px,2.6cqw,36px)] leading-[1.08] text-balance"
                  >
                    {active.quote}
                  </p>
                  <p className="m-0 flex gap-[9px] items-center text-[17px] leading-[1.4] font-semibold text-[#966E1B]">
                    <Check aria-hidden="true" size={19} weight="bold" className="flex-none block" />
                    <span>{helpDisplay}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
