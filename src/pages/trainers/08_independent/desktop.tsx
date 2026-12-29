import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { independentCards, independentHeading, type IndependenceCard } from './data'

function IndependenceGraphic({ id }: { id: IndependenceCard['id'] }) {
  if (id === 'independent') {
    return (
      <svg viewBox="0 0 190 130" aria-hidden="true" className="block w-full h-auto">
        <circle cx="95" cy="65" r="46" fill="#F4F0E5" />
        <circle cx="95" cy="65" r="46" fill="none" stroke="#C9A94A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(95 52) scale(1.25)">
          <circle r="9" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-17 33c0-13 7-20 17-20s17 7 17 20" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 190 130" aria-hidden="true" className="block w-full h-auto">
      <circle cx="70" cy="65" r="42" fill="#F4F0E5" />
      <circle cx="122" cy="65" r="42" fill="#F4F0E5" />
      <circle cx="70" cy="65" r="42" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="122" cy="65" r="42" fill="none" stroke="#C9A94A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(56 54) scale(0.85)">
        <circle r="9" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-17 33c0-13 7-20 17-20s17 7 17 20" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M96 58v14M89 65h14" fill="none" stroke="#5E817C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="137" y="70" textAnchor="middle" fontFamily="Figtree, sans-serif" fontSize="14" fontWeight="600" fill="#966E1B">
        FARE
      </text>
    </svg>
  )
}

export default function TrainersIndependentDesktop() {
  return (
    <section className="tq pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="flex flex-wrap gap-y-[12px] gap-x-[64px] items-end justify-between mb-[26px]">
            <div className="flex-[1_1_460px] max-w-[820px]">
              <h2
                className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
              >
                {independentHeading}
              </h2>
            </div>
          </div>

          <div className="mods">
            {independentCards.map((card) => (
              <article
                key={card.id}
                className="mod bg-[#FFFFFF] rounded-[8px] box-border p-[26px]"
              >
                <div className="modpic">
                  <IndependenceGraphic id={card.id} />
                </div>
                <div>
                  <h3 className="mt-0 mx-0 mb-[12px] font-semibold tracking-[-0.018em] text-[27px] leading-[1.28] text-[#0A3D37]">
                    {card.title}
                  </h3>
                  <ul className="m-0 p-0 grid gap-[9px]">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="list-none flex gap-[9px] items-start text-[17px] leading-[1.45] font-semibold text-[#0A3D37]"
                      >
                        <span className="pt-[2px]">
                          <Check aria-hidden="true" size={19} weight="bold" className="text-[#966E1B] block" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-[16px] mx-0 mb-0 text-[16.5px] leading-[1.45] font-semibold text-[#966E1B]">{card.footer}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
