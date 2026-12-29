import { LottieVerifiedPulse } from '../../../../shared/AnimatedIllustrations'
import { BorderBeam, NumberTicker } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { green } from '../../../../shared/theme'
import { existingPartnersContent } from './data'

export default function HireChannelPartnerExistingDesktop() {
  return (
    <section id="ready" className="pt-[clamp(48px,4.6cqw,66px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <p className="mt-0 mx-0 mb-[12px] text-[#966E1B] text-[17px] leading-[1.4] font-semibold">{existingPartnersContent.eyebrow}</p>
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {existingPartnersContent.title}
          </h2>
          <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{existingPartnersContent.subtitle}</p>

          <ol className="cst mt-[clamp(26px,2.8cqw,40px)] mx-0 mb-0 p-0 grid [border-bottom:5px_solid_#0A3D37]">
            {existingPartnersContent.stages.map((stage) => (
              <li
                key={stage.title}
                className={`${stage.className} list-none box-border text-[#0A3D37] rounded-t-[8px] rounded-b-none pt-[24px] px-[24px] pb-[26px]`}
                style={{ background: stage.bg }}
              >
                <h3 className="m-0 text-[#0A3D37] text-[27px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                  {stage.title}
                </h3>
                <p className="mt-[6px] mx-0 mb-0 text-[17px] leading-[1.45] font-medium text-pretty">{stage.body}</p>
              </li>
            ))}
          </ol>

          <div className="clb grid items-center mt-[clamp(40px,4.2cqw,60px)]">
            <div>
              <h3 className="m-0 text-[#0A3D37] text-[29px] leading-[1.18] font-semibold tracking-[-0.018em] text-balance">
                {existingPartnersContent.leaderboardTitle}
              </h3>
              <p className="mt-[10px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">
                {existingPartnersContent.leaderboardBody}
              </p>
            </div>

            <div
              className="relative bg-[#EBF3F0] rounded-[8px] py-[clamp(20px,2.4cqw,34px)] px-[clamp(18px,2.6cqw,38px)]"
            >
              <BorderBeam duration={11} borderRadius={8} />
              <p className="mt-0 mx-0 mb-[14px] text-[#966E1B] text-[19px] leading-[1.3] font-semibold flex items-center gap-[8px]">
                <LottieVerifiedPulse size={28} />
                <span>{existingPartnersContent.boardLabel}</span>
              </p>
              <ol className="m-0 p-0">
                {existingPartnersContent.rows.map((row, idx) => {
                  const pctMatch = /^(\d+)(%?)$/.exec(row.score.trim())
                  return (
                    <li
                      key={row.rank}
                      className="lbr"
                      style={
                        row.top
                          ? {
                              listStyle: 'none',
                              display: 'grid',
                              alignItems: 'center',
                              background: '#F5E7BA',
                              borderRadius: 8,
                              color: green,
                              padding: '13px 14px',
                            }
                          : {
                              listStyle: 'none',
                              display: 'grid',
                              alignItems: 'center',
                              borderTop: idx === 1 ? '1px solid transparent' : '1px solid rgba(10, 61, 55, 0.16)',
                              color: green,
                              padding: '13px 14px',
                            }
                      }
                    >
                      <span className="text-[20px] leading-[1.2] font-semibold">{row.rank}</span>
                      <span className="text-[19px] leading-[1.3] font-semibold">{row.name}</span>
                      <span className={`lbl text-[16px] leading-[1.35] font-normal ${(row.top) ? "text-[#0A3D37]" : "text-[#3F484A]"}`}>
                        {row.level}
                      </span>
                      <span className="text-[20px] leading-[1.2] font-semibold text-right">
                        {pctMatch ? <NumberTicker value={Number(pctMatch[1])} suffix={pctMatch[2]} /> : row.score}
                      </span>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-[12px] mx-0 mb-0 text-[15px] leading-[1.5] text-[#3F484A]">{existingPartnersContent.footnote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
