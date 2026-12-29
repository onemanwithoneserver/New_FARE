import { CheckCircle, Info } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { quizContent, type QuizProps } from './data'

export default function HireChannelPartnerQuizDesktop({ selectedId, onSelect }: QuizProps) {
  const chosen = quizContent.options.find((opt) => opt.id === selectedId) ?? null

  return (
    <section id="quiz" className="pt-[clamp(48px,4.6cqw,66px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <p className="mt-0 mx-0 mb-[12px] text-[#966E1B] text-[17px] leading-[1.4] font-semibold">{quizContent.eyebrow}</p>
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {quizContent.title}
          </h2>
          <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{quizContent.subtitle}</p>

          <div className="cqz grid mt-[clamp(26px,2.8cqw,40px)]">
            <div
              className="bg-[#EBF3F0] rounded-[8px] py-[clamp(26px,3.4cqw,50px)] px-[clamp(20px,3.4cqw,50px)]"
            >
              <p className="mt-0 mx-0 mb-[14px] text-[#966E1B] text-[18px] leading-[1.35] font-semibold">{quizContent.buyerPrompt}</p>

              <div
                className="cch bg-[#F4F0E5] rounded-[8px] p-[clamp(18px,2cqw,26px)] [border:1px_solid_rgba(10,61,55,0.09)]"
              >
                <p className="cbi bg-[#FFFFFF] text-[#0A3D37]">
                  {quizContent.buyerMessage}
                  <span className="block mt-[6px] text-[15px] leading-[1.4] font-normal tracking-[0] text-[#3F484A]">
                    {quizContent.buyerTime}
                  </span>
                </p>

                <div className="mt-[12px] min-h-[52px] flex justify-end">
                  {chosen ? (
                    <p
                      className={`cbo text-[18px] leading-[1.38] font-semibold ${(chosen.strong) ? "bg-[#0A3D37]" : "bg-[#FFFFFF]"} ${(chosen.strong) ? "text-[#FFFFFF]" : "text-[#0A3D37]"} ${(chosen.strong) ? "shadow-none" : "shadow-[0_8px_18px_-12px_rgba(6,38,34,0.18)]"}`}
                    >
                      {chosen.text}
                    </p>
                  ) : (
                    <span className="cbo cdt bg-[#F4F0E5]" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-[24px] mx-0 mb-[12px] text-[18px] leading-[1.4] font-semibold text-[#0A3D37]">{quizContent.questionPrompt}</p>

              <ul className="m-0 p-0 grid gap-[10px]">
                {quizContent.options.map((opt) => {
                  const active = opt.id === selectedId
                  return (
                    <li key={opt.id} className="list-none">
                      <button
                        type="button"
                        className={`qo [font:inherit] font-semibold text-[18px] leading-[1.3] cursor-pointer w-full text-left border-0 rounded-[8px] py-[15px] px-[20px] text-pretty ${(active) ? "bg-[#0A3D37]" : "bg-[#FFFFFF]"} ${(active) ? "text-[#FFFFFF]" : "text-[#0A3D37]"} ${(active) ? "shadow-[inset_0_0_0_2px_#E6C258]" : "shadow-[0_8px_20px_-14px_rgba(6,38,34,0.12)]"}`}
                        aria-pressed={active}
                        onClick={() => onSelect(opt.id)}
                      >
                        {opt.text}
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div aria-live="polite" className={`${(chosen) ? "mt-[14px]" : "mt-0"}`}>
                {chosen && (
                  <div
                    className={`flex gap-[10px] items-start rounded-[8px] py-[13px] px-[16px] text-[#0A3D37] text-[16.5px] leading-[1.45] font-medium ${(chosen.strong) ? "bg-[#E3EFEC]" : "bg-[#FBF3DB]"}`}
                  >
                    {chosen.strong ? (
                      <CheckCircle aria-hidden="true" size={21} weight="duotone" className="text-[#0A3D37] flex-none mt-[2px]" />
                    ) : (
                      <Info aria-hidden="true" size={21} weight="duotone" className="text-[#966E1B] flex-none mt-[2px]" />
                    )}
                    <span>{chosen.feedback}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="crs grid gap-[14px]">
              {quizContent.results.map((res) => (
                <div
                  key={res.title}
                  className="rounded-[8px] py-[clamp(24px,2.6cqw,36px)] px-[clamp(20px,2.6cqw,36px)] flex flex-col justify-center" style={{ background: res.bg }}
                >
                  <h3 className="m-0 text-[#0A3D37] text-[29px] leading-[1.18] font-semibold tracking-[-0.018em] text-balance">
                    {res.title}
                  </h3>
                  <p className="mt-[10px] mx-0 mb-0 text-[18px] leading-[1.55] text-pretty" style={{ color: res.textColor }}>{res.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
