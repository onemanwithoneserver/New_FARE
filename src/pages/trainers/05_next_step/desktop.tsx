import { Reveal } from '../../../shared/motion'
import { nextStepCopy, trainerStages } from './data'

export default function TrainersNextStepDesktop() {
  return (
    <section className="cq pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="mb-[26px] max-w-[820px]">
            <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{nextStepCopy.title}</h2>
          </div>
          <div className="bg-[#FFFFFF] rounded-[8px] box-border overflow-hidden">
            <div aria-hidden="true" className="h-[4px] [background:linear-gradient(90deg,#E6C258_0%,#F1E2B0_60%,#FFFFFF_100%)]" />
            <div className="pt-[24px] px-[clamp(18px,2.4cqw,32px)] pb-[30px]">
              <p className="mt-0 mx-0 mb-[14px] text-[16px] leading-[1.4] font-semibold text-[#966E1B]">{nextStepCopy.stageLabel}</p>
              <ol className="stair m-0 p-0 flex">
                {trainerStages.map((stage, i) => (
                  <li
                    key={stage.title}
                    className={`${`st st${i} tst`} text-[#0A3D37] pt-[16px] px-[16px] pb-[18px] box-border list-none`}
                    style={{ background: stage.background }}
                  >
                    <strong className="block text-[17.5px] leading-[1.25] font-semibold tracking-[-0.018em]">{stage.title}</strong>
                    <span className="block mt-[6px] text-[15.5px] leading-[1.4] font-medium">{stage.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
