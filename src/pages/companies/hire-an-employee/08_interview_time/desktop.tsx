import { DotPattern, NumberTicker } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { ArrowIcon } from '../../../../shared/ui'
import { interviewTimeContent, type TimeSegment } from './data'

function InterviewBar({ title, summary, segments }: { title: string; summary: string; segments: TimeSegment[] }) {
  return (
    <div>
      <div className="flex flex-wrap justify-between gap-y-[4px] gap-x-[20px] items-baseline">
        <h3 className="m-0 text-[#FFFFFF] text-[24px] leading-[1.3] font-semibold tracking-[-0.018em]">{title}</h3>
        <p className="m-0 text-[18px] leading-[1.4] font-semibold text-[#E6C258]">{summary}</p>
      </div>
      <div className="flex gap-[3px] mt-[14px] rounded-[8px] overflow-hidden">
        {segments.map((seg) => (
          <div
            key={seg.label}
            className="min-w-0 py-[21px] px-0 text-center text-[20px] leading-[1.2] font-semibold" style={{ flex: `${seg.minutes} 1 0px`, background: seg.bg, color: seg.fg }}
          >
            {seg.minutes}
          </div>
        ))}
      </div>
      <ul className="kg mt-[14px] mx-0 mb-0 p-0 grid gap-y-[7px] gap-x-[22px]">
        {segments.map((seg) => (
          <li
            key={seg.label}
            className={`list-none flex justify-between gap-[14px] [border-top:1px_solid_rgba(255,255,255,0.2)] pt-[8px] text-[17px] leading-[1.4] ${(seg.highlighted) ? "text-[#FFFFFF]" : "text-[#C9D6D2]"} ${(seg.highlighted) ? "font-semibold" : "font-normal"}`}
          >
            <span>{seg.label}</span>
            <span className="whitespace-nowrap">
              <NumberTicker value={seg.minutes} /> min
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function HireEmployeeInterviewTimeDesktop() {
  return (
    <section
      id="book"
      className="relative overflow-hidden [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] py-0 px-[clamp(20px,5cqw,72px)] mt-[clamp(48px,5cqw,72px)]"
    >
      <DotPattern opacity={0.38} />
      <Reveal>
        <div className="relative z-[1] max-w-[1240px] my-0 mx-auto py-[clamp(52px,4.7cqw,68px)] px-0">
          <h2
            className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.018em] text-[clamp(34px,4.9cqw,70px)] leading-[1.06]"
          >
            {interviewTimeContent.titleLead}
            <span className="text-[#E6C258] block">{interviewTimeContent.titleAccent}</span>
          </h2>
          <p className="mt-[22px] mx-0 mb-0 max-w-[660px] text-[20px] leading-[1.6] text-[#D9E3DF]">{interviewTimeContent.intro}</p>

          <div className="grid gap-[clamp(40px,4.4cqw,62px)] mt-[clamp(38px,4.2cqw,60px)]">
            <InterviewBar
              title={interviewTimeContent.regular.title}
              summary={interviewTimeContent.regular.summary}
              segments={interviewTimeContent.regular.segments}
            />
            <div>
              <InterviewBar
                title={interviewTimeContent.fare.title}
                summary={interviewTimeContent.fare.summary}
                segments={interviewTimeContent.fare.segments}
              />
              <p className="mt-[18px] mx-0 mb-0 max-w-[660px] text-[18px] leading-[1.6] text-[#D9E3DF]">
                {interviewTimeContent.fare.footnote}
              </p>
            </div>
          </div>

          <div
            className="cb grid gap-y-[22px] gap-x-[60px] items-center mt-[clamp(46px,5cqw,74px)] pt-[clamp(32px,3.2cqw,44px)] [border-top:1px_solid_rgba(255,255,255,0.28)]"
          >
            <div>
              <p className="m-0 text-[#FFFFFF] text-[clamp(25px,2.4cqw,34px)] leading-[1.2] font-semibold tracking-[-0.018em]">
                {interviewTimeContent.ctaHeading}
              </p>
              <p className="mt-[10px] mx-0 mb-0 text-[18px] leading-[1.55] text-[#D9E3DF]">{interviewTimeContent.ctaSubtitle}</p>
            </div>
            <div>
              <a
                href={interviewTimeContent.ctaHref}
                target="_blank"
                rel="noopener"
                className="btn btn-gold fare-shimmer-btn relative overflow-hidden inline-block no-underline box-border rounded-[8px] text-[19px] leading-[24px] font-semibold text-center py-[18px] px-[32px] [background:linear-gradient(135deg,#E6C258_0%,#F1D47C_100%)] text-[#0A3D37]"
              >
                <span className="inline-flex items-center justify-center gap-[10px]">
                  <span>{interviewTimeContent.ctaLabel}</span>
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
