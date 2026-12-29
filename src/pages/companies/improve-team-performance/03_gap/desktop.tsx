import { Reveal } from '../../../../shared/motion'
import { gapContent } from './data'

export default function ImproveTeamGapDesktop() {
  return (
    <section
      id="gap"
      className="bg-[#EBF3F0] mt-[clamp(56px,5.6cqw,80px)] py-[clamp(56px,5.6cqw,80px)] px-[clamp(20px,3.4cqw,48px)]"
    >
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="tgg grid items-center">
            <div>
              <h2
                className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
              >
                {gapContent.titleLead}
                <span className="block text-[#1F7A70]">{gapContent.titleAccent}</span>
              </h2>
              <p className="mt-[16px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{gapContent.intro}</p>
            </div>

            <div>
              <div
                className="tgr tgh grid pt-0 px-0 pb-[10px] [border-bottom:1px_solid_rgba(10,61,55,0.09)] text-[17px] leading-[1.4] font-semibold text-[#966E1B]"
                aria-hidden="true"
              >
                {gapContent.headers.map((header) => (
                  <span key={header}>{header}</span>
                ))}
              </div>

              <ul className="m-0 p-0">
                {gapContent.rows.map((row, idx) => (
                  <li
                    key={row.name}
                    className={`tgr list-none grid items-center py-[15px] px-0 text-[#0A3D37] ${(idx === 0) ? "[border-top:1px_solid_transparent]" : "[border-top:1px_solid_rgba(10,61,55,0.09)]"}`}
                  >
                    <span>
                      <strong className="block text-[20px] leading-[1.28] font-semibold tracking-[-0.018em]">{row.name}</strong>
                      <span className="block mt-[2px] text-[16px] leading-[1.4] text-[#3F484A]">{row.role}</span>
                    </span>
                    <span className="tgc text-[17px] leading-[1.4] text-[#3F484A]">
                      <span className="tgl hidden text-[15px] font-semibold text-[#966E1B]">
                        Pattern
                      </span>
                      {row.pattern}
                    </span>
                    <span className="tgc text-[17px] leading-[1.4] font-semibold">
                      <span className="tgl hidden text-[15px] font-semibold text-[#966E1B]">
                        Reason
                      </span>
                      <span>{row.reason}</span>
                    </span>
                    <span
                      className="tgn bg-[#F3E3B0] text-[#0A3D37] rounded-[8px] py-[9px] px-[14px] text-[17px] leading-[1.4] font-semibold w-fit whitespace-nowrap"
                    >
                      {row.fix}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-[14px] mx-0 mb-0 text-[15px] leading-[1.5] text-[#3F484A]">{gapContent.footnote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
