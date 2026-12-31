import { Check, Handshake, UserCircle } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold, EASE, green } from '../../../shared/theme'
import { IconBadge } from '../../../shared/ui'
import { YoutubeLongPlayer } from '../../../shared/YoutubeVideoShowcase'
import { independentCards, independentHeading } from './data'

export default function TrainersIndependentDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="mb-[26px] max-w-[820px]">
            <h2
              className="m-0 text-[#0A3D37] font-semibold tracking-[-0.02em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
            >
              {independentHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 @[860px]/pg:grid-cols-2 gap-[22px] items-stretch">
            {independentCards.map((card, idx) => {
              const isPartner = card.id === 'adds'
              const CardIcon = isPartner ? Handshake : UserCircle
              return (
                <Reveal key={card.id} delay={idx * 0.06} className="flex">
                  <SpotlightCard
                    className={`flex-1 bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] box-border p-[clamp(22px,2.6cqw,32px)] flex flex-col ${
                      isPartner ? '[border-top:3px_solid_#1B766B]' : '[border-top:3px_solid_#E6C258]'
                    }`}
                    spotlightColor={isPartner ? 'rgba(27,118,107,0.14)' : 'rgba(230,194,88,0.16)'}
                  >
                    <div className="flex items-center justify-between gap-[10px] mb-[16px]">
                      <div className="flex items-center gap-[10px]">
                        <IconBadge
                          size={38}
                          radius={8}
                          background={isPartner ? '#EBF3F0' : '#FBF3DB'}
                          color={isPartner ? green : darkGold}
                        >
                          <CardIcon size={20} weight="duotone" />
                        </IconBadge>
                        <h3 className="m-0 font-semibold tracking-[-0.018em] text-[clamp(22px,1.9cqw,26px)] leading-[1.2] text-[#0A3D37]">
                          {card.title}
                        </h3>
                      </div>
                      <span
                        className={`text-[13px] font-bold tabular-nums opacity-[0.75] ${
                          isPartner ? 'text-[#0A3D37]' : 'text-[#966E1B]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <YoutubeLongPlayer title={card.title} className="mb-[20px]" />

                    <ul className="m-0 p-0 grid gap-[10px]">
                      {card.bullets.map((bullet, bIdx) => (
                        <motion.li
                          key={bullet}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: false, amount: 0.2 }}
                          transition={{ duration: 0.3, delay: bIdx * 0.05, ease: EASE }}
                          className="list-none flex gap-[10px] items-start text-[16.5px] leading-[1.45] font-semibold text-[#0A3D37]"
                        >
                          <span className="pt-[2px] flex-none">
                            <Check
                              aria-hidden="true"
                              size={18}
                              weight="bold"
                              className={isPartner ? 'text-[#1B766B] block' : 'text-[#966E1B] block'}
                            />
                          </span>
                          <span>{bullet}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <p
                      className={`mt-auto pt-[16px] mx-0 mb-0 [border-top:1px_dashed_rgba(10,61,55,0.12)] text-[16px] leading-[1.45] font-semibold ${
                        isPartner ? 'text-[#1B766B]' : 'text-[#966E1B]'
                      }`}
                    >
                      {card.footer}
                    </p>
                  </SpotlightCard>
                </Reveal>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
