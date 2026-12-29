import { Medal } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { ProjectBuildingArt } from '../05_project_course/desktop'
import { buyerCardsContent } from './data'

export default function HireChannelPartnerBuyerCardsDesktop() {
  return (
    <section
      className="bg-[#0A3D37] mt-[clamp(50px,4.9cqw,72px)] py-[clamp(48px,4.7cqw,68px)] px-[clamp(20px,3.4cqw,48px)]"
    >
      <Reveal>
        <div className="ccr max-w-[1296px] my-0 mx-auto box-border grid items-center">
          <div>
            <p className="mt-0 mx-0 mb-[12px] text-[#E6C258] text-[17px] leading-[1.4] font-semibold">{buyerCardsContent.eyebrow}</p>
            <h2
              className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
            >
              {buyerCardsContent.titleLead}
              <span className="text-[#E6C258] block">{buyerCardsContent.titleAccent}</span>
            </h2>
            <p className="mt-[14px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#E6DCC4] text-pretty">{buyerCardsContent.intro}</p>
            <div className="mt-[24px] max-w-[470px]">
              <ul className="m-0 p-0">
                {buyerCardsContent.bullets.map((b) => (
                  <li
                    key={b}
                    className="list-none [border-top:1px_solid_rgba(255,255,255,0.24)] py-[8px] px-0 text-[18px] leading-[1.35] font-semibold text-[#FFFFFF]"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="m-0">
            <div className="kcs grid">
              {buyerCardsContent.cards.map((card) => (
                <div
                  key={card.id}
                  className={`${card.className} text-[#0A3D37] rounded-[8px] overflow-hidden box-border flex flex-col`}
                  style={{ background: card.bg }}
                >
                  {card.hasArt && (
                    <div className="zart bg-[#F4F0E5]">
                      <ProjectBuildingArt />
                    </div>
                  )}
                  <div className="pt-[22px] px-[24px] pb-[24px] flex-1 flex flex-col">
                    <div className="flex">
                      <span
                        className="[border:1.5px_dashed_rgba(11,59,54,0.5)] rounded-[8px] py-[9px] px-[13px] text-[15px] leading-[1.25] font-semibold text-[#0A3D37]"
                      >
                        {card.logoLabel}
                      </span>
                    </div>
                    <p className="mt-[18px] mx-0 mb-0 text-[29px] leading-[1.12] font-semibold tracking-[-0.018em] text-balance">
                      {card.headline}
                    </p>
                    <p className="mt-[9px] mx-0 mb-[20px] text-[18px] leading-[1.42] text-pretty" style={{ color: card.bodyColor }}>{card.body}</p>
                    <div className="mt-auto [border-top:1px_solid_rgba(11,59,54,0.24)] pt-[14px]">
                      <p className="m-0 text-[20px] leading-[1.28] font-semibold tracking-[-0.018em]">{card.name}</p>
                      <p
                        className="mt-[4px] mx-0 mb-0 flex gap-[7px] items-center text-[16px] leading-[1.35] font-semibold" style={{ color: card.badgeColor }}
                      >
                        <Medal aria-hidden="true" size={20} weight="duotone" className="flex-none" />
                        <span>{card.badge}</span>
                      </p>
                    </div>
                    <p
                      className="mt-[16px] mx-0 mb-0 bg-[#0A3D37] text-[#FFFFFF] rounded-[8px] py-[12px] px-[14px] text-center text-[17px] leading-[1.35] font-semibold"
                    >
                      {card.cta}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <figcaption className="mt-[16px] text-[15px] leading-[1.5] text-[#C9D6D2]">{buyerCardsContent.caption}</figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  )
}
