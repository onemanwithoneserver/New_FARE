import { Reveal } from '../../../../shared/motion'
import { engageContent } from './data'

export default function HireAssociatesEngageDesktop() {
  return (
    <section id="engage" className="pt-[clamp(48px,4.6cqw,66px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {engageContent.titleLine1}
            <span className="block">{engageContent.titleLine2}</span>
          </h2>
          <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{engageContent.subtitle}</p>

          <div className="pwy mt-[clamp(26px,2.8cqw,40px)] mx-0 mb-0 grid">
            {engageContent.columns.map((col) => (
              <div key={col.title} className="pt-[18px]" style={{ borderTop: `4px solid ${col.borderColor}` }}>
                <h3 className="m-0 text-[#0A3D37] text-[27px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                  {col.title}
                </h3>
                <ul className="mt-[14px] mx-0 mb-0 p-0">
                  {col.items.map((item) => (
                    <li key={item.title} className="list-none [border-top:1px_solid_rgba(10,61,55,0.09)] pt-[13px] px-0 pb-[14px]">
                      <h4 className="m-0 text-[20px] leading-[1.28] font-semibold tracking-[-0.018em] text-[#0A3D37]">{item.title}</h4>
                      <p className="mt-[3px] mx-0 mb-0 text-[17px] leading-[1.55] text-[#3F484A] text-pretty">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
