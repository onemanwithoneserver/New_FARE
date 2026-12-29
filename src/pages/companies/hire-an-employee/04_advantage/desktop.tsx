import { Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
import knowImg from '../../../../assets/images/hire-an-employee/v3-know2.jpg'
import qaImg from '../../../../assets/images/hire-an-employee/v2-qa-m.jpg'
import seeImg from '../../../../assets/images/hire-an-employee/v3-see.jpg'
import { advantageCards, advantageHeader, type AdvantageCard } from './data'

const cardImages: Record<AdvantageCard['id'], string> = {
  discover: seeImg,
  know: knowImg,
  shortlist: qaImg,
}

export default function HireEmployeeAdvantageDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <p className="mt-0 mx-0 mb-[8px] text-[17px] leading-[1.4] font-semibold text-[#966E1B]">{advantageHeader.eyebrow}</p>
          <div className="flex flex-wrap gap-y-[12px] gap-x-[64px] items-end justify-between mb-[26px]">
            <div className="flex-[1_1_460px] max-w-[820px]">
              <h2
                className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
              >
                {advantageHeader.title}
              </h2>
            </div>
          </div>

          <ul className="a3g m-0 p-0 grid gap-[18px]">
            {advantageCards.map((card) => (
              <li
                key={card.id}
                className="a3 list-none rounded-[8px] overflow-hidden flex flex-col"
                style={{ background: card.background }}
              >
                <div className="pt-[28px] px-[26px] pb-[26px] flex-1">
                  <h3 className="m-0 text-[#0A3D37] text-[29px] leading-[1.18] font-semibold tracking-[-0.018em]">{card.title}</h3>
                  <p className="mt-[12px] mx-0 mb-0 text-[18px] leading-[1.55] text-pretty" style={{ color: card.bodyColor }}>{card.body}</p>
                </div>
                <div
                  className="my-0 mx-[26px] rounded-t-[8px] rounded-b-none overflow-hidden bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.09)] border-b-0"
                >
                  <ProgressiveImage
                    alt={card.imageAlt}
                    src={cardImages[card.id]}
                    className="w-full h-auto aspect-[716_/_850] object-cover [object-position:center_top]"
                  />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
