import { CalendarCheck, Headset, UserFocus } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold, EASE, green } from '../../../shared/theme'
import { IconBadge } from '../../../shared/ui'
import { YoutubeShortPlayer } from '../../../shared/YoutubeVideoShowcase'
import { toolColumns, toolsCopy } from './data'

const toolIcons = [Headset, CalendarCheck, UserFocus]

export default function TrainersToolsDesktop() {
  return (
    <section id="tools" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden scroll-mt-[12px]">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="mb-[26px] max-w-[820px]">
            <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
              {toolsCopy.title}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="bg-[#FBF3DB] [border:1px_solid_rgba(150,110,27,0.18)] [border-top:3px_solid_#E6C258] text-[#0A3D37] rounded-[8px] py-[20px] px-[28px] text-center">
            <p className="m-0 font-semibold tracking-[-0.018em] text-[clamp(21px,2.1cqw,28px)] leading-[1.24]">
              {toolsCopy.banner}
            </p>
          </div>

          <div className="mt-[20px] grid grid-cols-1 @[760px]/pg:grid-cols-3 gap-[20px] items-stretch">
            {toolColumns.map((col, idx) => {
              const ToolIcon = toolIcons[idx] ?? Headset
              const isMid = idx === 1
              return (
                <Reveal key={col.key} delay={idx * 0.05} className="flex">
                  <SpotlightCard
                    className={`flex-1 rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] overflow-hidden flex flex-col p-[22px] ${
                      isMid
                        ? 'bg-[#EBF3F0] [border-top:3px_solid_#1B766B]'
                        : 'bg-[#F4F0E5] [border-top:3px_solid_#E6C258]'
                    }`}
                    spotlightColor={isMid ? 'rgba(27,118,107,0.14)' : 'rgba(230,194,88,0.18)'}
                  >
                    <div className="flex items-center justify-between gap-[10px] mb-[16px]">
                      <IconBadge size={38} radius={8} background="#FFFFFF" color={isMid ? green : darkGold}>
                        <ToolIcon size={19} weight="duotone" />
                      </IconBadge>
                      <span
                        className={`rounded-full bg-[rgba(255,255,255,0.85)] py-[4px] px-[10px] text-[12px] font-bold tabular-nums ${
                          isMid ? 'text-[#0A3D37]' : 'text-[#966E1B]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <YoutubeShortPlayer
                      title={`${col.title} — ${col.subtitle}`}
                      className="mb-[18px]"
                    />

                    <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">
                      {col.title}
                    </h3>
                    <p
                      className={`mt-[4px] mx-0 mb-[10px] font-semibold tracking-[-0.018em] text-[18px] leading-[1.28] ${
                        isMid ? 'text-[#1B766B]' : 'text-[#966E1B]'
                      }`}
                    >
                      {col.subtitle}
                    </p>
                    <p className="mt-0 mx-0 mb-[18px] text-[16.5px] leading-[1.52] text-[#3F484A] text-pretty">
                      {col.text}
                    </p>

                    <div className="mt-auto pt-[14px] [border-top:1px_dashed_rgba(10,61,55,0.12)] flex flex-wrap gap-[7px]">
                      {col.tags.map((tag, tIdx) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false, amount: 0.2 }}
                          transition={{ duration: 0.26, delay: tIdx * 0.04, ease: EASE }}
                          whileHover={{ y: -1 }}
                          className="rounded-full bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.09)] text-[#0A3D37] text-[13.5px] leading-[1.35] font-semibold py-[4px] px-[11px] [transition:box-shadow_0.2s_ease] hover:shadow-[0_6px_14px_-8px_rgba(6,38,34,0.22)]"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              )
            })}
          </div>

          <p className="mt-[16px] mx-0 mb-0 text-center text-[15px] leading-[1.5] text-[#3F484A]">
            {toolsCopy.caption}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
