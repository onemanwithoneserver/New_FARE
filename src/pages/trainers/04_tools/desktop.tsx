import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { ProgressiveImage } from '../../../shared/ProgressiveMedia'
import expImg from '../../../assets/images/trainers/exp.jpg'
import { toolColumns, toolsCopy } from './data'

export function ToolPreview({ columnKey, darkBg = false }: { columnKey: 'practice' | 'implementation' | 'step-in'; darkBg?: boolean }) {
  if (columnKey === 'practice') {
    const col = toolColumns[0]
    return <ProgressiveImage alt={col.imageAlt} src={expImg} className="w-full h-auto aspect-[800_/_560] object-cover" />
  }
  if (columnKey === 'implementation') {
    const col = toolColumns[1]
    return (
      <div
        aria-hidden="true"
        className={`scr aspect-[800_/_560] overflow-hidden flex flex-col justify-center py-0 px-[7%] box-border ${(darkBg) ? "bg-[#0A3D37]" : "bg-[#EBF3F0]"}`}
      >
        <div className="bg-[#FFFFFF] rounded-[8px] pt-[14px] px-[14px] pb-[15px] [border:1px_solid_rgba(10,61,55,0.09)]">
          <div className="flex justify-between gap-[8px] text-[14.5px] leading-[1.3] font-semibold text-[#0A3D37] mb-[13px]">
            <span>{col.plannerTitle}</span>
            <span className="text-[#966E1B]">{col.plannerScore}</span>
          </div>
          <div className="flex gap-[2px]">
            {col.days?.map((d) => (
              <span key={d.label} className="flex-1 flex flex-col gap-[7px] items-center text-[14px] leading-[1.2] font-semibold text-[#0A3D37]">
                <span
                  className={`w-[28px] h-[28px] rounded-full box-border flex items-center justify-center text-[#FFFFFF] ${(d.done) ? "bg-[#0A3D37]" : "bg-transparent"} ${(d.done) ? "" : "[border:2px_solid_#E6C258]"}`}
                >
                  {d.done && <Check size={15} weight="bold" />}
                </span>
                {d.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }
  const col = toolColumns[2]
  return (
    <div
      aria-hidden="true"
      className={`scr aspect-[800_/_560] overflow-hidden flex flex-col justify-center py-0 px-[7%] box-border ${(darkBg) ? "bg-[#0A3D37]" : "bg-[#EBF3F0]"}`}
    >
      <div className="bg-[#FFFFFF] rounded-[8px] pt-[14px] px-[14px] pb-[15px] [border:1px_solid_rgba(10,61,55,0.09)] grid gap-[8px]">
        <p className="mt-0 mx-0 mb-[3px] text-[14.5px] leading-[1.3] font-semibold text-[#0A3D37]">{col.batchTitle}</p>
        {col.rows?.map((r) => (
          <div
            key={r.name}
            className={`flex justify-between gap-[8px] rounded-[8px] py-[8px] px-[11px] text-[14.5px] leading-[1.3] font-semibold text-[#0A3D37] ${r.warn ? (darkBg ? 'bg-[#E6C258]' : 'bg-[#F3E3B0]') : 'bg-[#F4F0E5]'}`}
          >
            <span className="whitespace-nowrap">{r.name}</span>
            <span className="font-semibold whitespace-nowrap text-[#0A3D37]">{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TrainersToolsDesktop() {
  return (
    <section id="tools" className="threewrap pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden scroll-mt-[12px]">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="mb-[26px] max-w-[820px]">
            <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{toolsCopy.title}</h2>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="three-wide">
            <div
              className="relative z-[1] bg-[#FBF3DB] text-[#0A3D37] rounded-[8px] min-h-[84px] box-border py-[20px] px-[30px] flex items-center justify-center text-center"
            >
              <p className="m-0 font-semibold tracking-[-0.018em] text-[clamp(23px,2.2cqw,29px)] leading-[1.24]">
                {toolsCopy.banner}
              </p>
            </div>
            <div className="grid grid-cols-1 @[700px]/pg:grid-cols-2 @[1020px]/pg:grid-cols-3 gap-[24px] py-[16px] @[700px]/pg:py-0 px-[14px] @[700px]/pg:px-[24px]">
              {toolColumns.map((col) => (
                <div key={col.key} className="flex flex-col py-0 px-[14px]">
                  <div aria-hidden="true" className="flex-none h-[16px] bg-[#0A3D37] rounded-t-none rounded-b-[4px] my-0 mx-[-14px]" />
                  <div className="flex-1 bg-[#F4F0E5] pt-[22px] px-[28px] pb-[24px]">
                    <div className="rounded-[8px] overflow-hidden">
                      <ToolPreview columnKey={col.key} />
                    </div>
                    <h3 className="mt-[18px] mx-0 mb-[4px] text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">{col.title}</h3>
                    <p className="mt-0 mx-0 mb-[10px] font-semibold tracking-[-0.018em] text-[19px] leading-[1.28] text-[#966E1B]">{col.subtitle}</p>
                    <p className="mt-0 mx-0 mb-[18px] text-[17px] leading-[1.52] text-[#3F484A]">{col.text}</p>
                    <div className="flex flex-wrap gap-[7px]">
                      {col.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-[#ECE5D3] text-[#0A3D37] text-[14.5px] leading-[1.4] font-semibold py-[5px] px-[13px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div aria-hidden="true" className="flex-none h-[18px] bg-[#0A3D37] rounded-t-[4px] rounded-b-none my-0 mx-[-14px]" />
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="h-[14px] bg-[#0A3D37] rounded-t-[4px] rounded-b-none" />
            <div
              aria-hidden="true"
              className="h-[16px] rounded-t-none rounded-b-[8px] [background:repeating-linear-gradient(120deg,#AEC5C3_0px,#AEC5C3_2px,#EAE3CE_2px,#EAE3CE_11px)]"
            />
          </div>
          <p className="mt-[16px] mx-0 mb-0 text-center text-[15px] leading-[1.5] text-[#3F484A]">{toolsCopy.caption}</p>
        </Reveal>
      </div>
    </section>
  )
}
