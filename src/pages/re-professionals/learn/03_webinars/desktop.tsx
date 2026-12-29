import {
  Briefcase,
  ChatCircleText,
  GraduationCap,
  ShareNetwork,
  SquaresFour,
  TrendUp,
  VideoCamera,
} from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, EASE, green } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { webinarGroups, webinarsCopy } from './data'

const categoryIcons = [SquaresFour, ShareNetwork, Briefcase, GraduationCap, TrendUp]

export default function LearnWebinarsDesktop() {
  const [activeTab, setActiveTab] = useState(0)
  const activeGroup = webinarGroups[activeTab] ?? webinarGroups[0]
  const ActiveCatIcon = categoryIcons[activeTab] ?? SquaresFour

  return (
    <section id="webinars" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 scroll-mt-[12px]">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-[20px]">
            <div className="max-w-[680px]">
              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
                {webinarsCopy.title}
              </h2>
              <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">
                {webinarsCopy.intro}
              </p>
            </div>
            <div className="inline-flex items-center gap-[8px] py-[7px] px-[14px] rounded-full bg-[#FBF3DB] [border:1px_solid_rgba(150,110,27,0.24)] text-[#966E1B] text-[14px] font-semibold">
              <VideoCamera aria-hidden="true" size={16} weight="duotone" className="text-[#966E1B]" />
              <span>0{activeTab + 1} / 0{webinarGroups.length}</span>
            </div>
          </div>
        </Reveal>

        <div
          role="tablist"
          aria-label={webinarsCopy.title}
          className="mt-[clamp(24px,2.6cqw,34px)] flex flex-wrap gap-[8px]"
        >
          {webinarGroups.map((group, idx) => {
            const CatIcon = categoryIcons[idx] ?? SquaresFour
            const selected = activeTab === idx
            return (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(idx)}
                className={`inline-flex items-center gap-[8px] rounded-full py-[9px] px-[16px] text-[15px] leading-[1.3] font-semibold cursor-pointer [transition:background-color_0.22s_ease,color_0.22s_ease,border-color_0.22s_ease,box-shadow_0.22s_ease] ${
                  selected
                    ? 'bg-[#0A3D37] text-[#FFFFFF] [border:1px_solid_#0A3D37] shadow-[0_10px_20px_-12px_rgba(6,38,34,0.45)]'
                    : 'bg-[#FFFFFF] text-[#0A3D37] [border:1px_solid_rgba(10,61,55,0.14)] hover:bg-[#F4F0E5] hover:[border:1px_solid_rgba(10,61,55,0.26)]'
                }`}
              >
                <CatIcon
                  aria-hidden="true"
                  size={17}
                  weight="duotone"
                  className={selected ? 'text-[#E6C258]' : 'text-[#966E1B]'}
                />
                <span>{group.category}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.category}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="mt-[18px] rounded-[8px] bg-[#F4F0E5] [border:1px_solid_rgba(10,61,55,0.1)] p-[clamp(18px,2.2cqw,28px)] box-border"
          >
            <div className="flex items-center justify-between gap-[12px] mb-[18px]">
              <div className="flex items-center gap-[12px]">
                <IconBadge size={38} radius={8} background="#FFFFFF" color={darkGold}>
                  <ActiveCatIcon size={19} weight="duotone" />
                </IconBadge>
                <h3 className="m-0 text-[20px] leading-[1.28] font-semibold tracking-[-0.018em] text-[#0A3D37]">
                  {activeGroup.category}
                </h3>
              </div>
              <span className="text-[13.5px] font-semibold text-[#966E1B] tabular-nums">
                0{activeGroup.items.length}
              </span>
            </div>

            <div className="grid grid-cols-1 @[760px]/pg:grid-cols-2 gap-[16px]">
              {activeGroup.items.map((item, idx) => {
                const accentGold = idx % 2 === 0
                return (
                  <SpotlightCard
                    key={item.title}
                    spotlightColor={accentGold ? 'rgba(230,194,88,0.16)' : 'rgba(27,118,107,0.12)'}
                    className={`fare-card box-border w-full min-w-0 bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] ${
                      accentGold ? '[border-top:3px_solid_#E6C258]' : '[border-top:3px_solid_#1B766B]'
                    } p-[clamp(20px,2.2cqw,28px)] flex flex-col justify-between gap-[18px]`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-[10px] mb-[14px]">
                        <IconBadge
                          size={34}
                          radius={8}
                          background={accentGold ? '#FBF3DB' : '#EBF3F0'}
                          color={accentGold ? darkGold : green}
                        >
                          <ChatCircleText size={17} weight="duotone" />
                        </IconBadge>
                        <span className="rounded-full py-[3px] px-[10px] bg-[#FBF9F4] [border:1px_solid_rgba(10,61,55,0.1)] text-[12.5px] font-semibold text-[#5E7471] tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <h4 className="m-0 text-[20px] leading-[1.34] font-semibold tracking-[-0.018em] text-[#0A3D37] text-pretty">
                        {item.title}
                      </h4>
                      <p className="mt-[10px] mx-0 mb-0 text-[16.5px] leading-[1.55] text-[#3F484A] text-pretty">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-[14px] [border-top:1px_solid_rgba(10,61,55,0.08)] flex items-center justify-between gap-[12px]">
                      <SmartLink
                        className="fcl fare-link inline-flex items-center gap-[8px] no-underline bg-[#0A3D37] text-[#FFFFFF] rounded-[8px] py-[10px] px-[20px] text-[15.5px] leading-[22px] font-semibold hover:bg-[#12544C]"
                        aria-label={`Register, ${item.title}`}
                        href={webinarsCopy.registerHref}
                      >
                        <span>{webinarsCopy.registerLabel}</span>
                        <ArrowIcon size={15} />
                      </SmartLink>
                    </div>
                  </SpotlightCard>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
