import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { profilesContent } from './data'

export default function HireAssociatesProfilesDesktop() {
  return (
    <section id="profiles" className="pt-[clamp(48px,4.6cqw,66px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {profilesContent.title}
          </h2>
          <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{profilesContent.subtitle}</p>

          <ul className="pbk mt-[clamp(26px,2.8cqw,40px)] mx-0 mb-0 p-0 grid">
            {profilesContent.cards.map((card) => (
              <li
                key={card.title}
                className="list-none rounded-[8px] p-[clamp(24px,2.6cqw,38px)] flex flex-col" style={{ background: card.bg }}
              >
                <h3 className="m-0 text-[#0A3D37] text-[29px] leading-[1.18] font-semibold tracking-[-0.018em] text-balance">
                  {card.title}
                </h3>
                <p className="mt-[6px] mx-0 mb-0 text-[20px] leading-[1.55] text-pretty" style={{ color: card.mutedColor }}>{card.subtitle}</p>

                <div className="pf2 grid mb-[24px]">
                  <div>
                    <p className="mt-[22px] mx-0 mb-[6px] text-[17px] leading-[1.4] font-semibold" style={{ color: card.mutedColor }}>
                      {profilesContent.bringLabel}
                    </p>
                    <ul className="m-0 p-0">
                      {card.bring.map((item) => (
                        <li
                          key={item}
                          className="list-none [border-top:1px_solid_rgba(10,61,55,0.09)] py-[8px] px-0 text-[18px] leading-[1.35] font-semibold text-[#0A3D37]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mt-[22px] mx-0 mb-[6px] text-[17px] leading-[1.4] font-semibold" style={{ color: card.mutedColor }}>
                      {profilesContent.gainLabel}
                    </p>
                    <p
                      className="m-0 [border-top:1px_solid_rgba(10,61,55,0.09)] pt-[9px] flex gap-[9px] text-[20px] leading-[1.28] font-semibold tracking-[-0.018em] text-[#0A3D37]"
                    >
                      <Check aria-hidden="true" size={22} weight="bold" className="flex-none mt-[2px]" />
                      <span>{card.gain}</span>
                    </p>
                  </div>
                </div>

                <p className="mt-auto mx-0 mb-0 text-[17px] leading-[1.4]" style={{ color: card.mutedColor }}>
                  {profilesContent.trainedPrefix}
                  <strong className="font-semibold text-[#0A3D37]">{card.trainedIn}</strong>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
