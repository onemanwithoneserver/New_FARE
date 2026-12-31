import { CalendarCheck, Headset, UserFocus } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { DotPattern, SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold, EASE, green } from '../../../shared/theme'
import { IconBadge } from '../../../shared/ui'
import { YoutubeLongPlayer } from '../../../shared/YoutubeVideoShowcase'
import { toolColumns, toolsCopy } from './data'

const toolIcons = [Headset, CalendarCheck, UserFocus]

export default function TrainersToolsDesktop() {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeTool = toolColumns[activeIdx] ?? toolColumns[0]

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
          <div className="relative overflow-hidden bg-[#FBF3DB] rounded-[8px] p-[clamp(22px,2.8cqw,38px)] grid grid-cols-1 @[900px]/pg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[clamp(22px,3cqw,42px)] items-center">
            <DotPattern color="rgba(150,110,27,0.14)" gap={24} opacity={0.45} />

            <div className="relative z-[1] flex flex-col gap-[16px] min-w-0">
              <p className="m-0 font-semibold tracking-[-0.02em] text-[clamp(24px,2.3cqw,32px)] leading-[1.16] text-[#0A3D37] text-balance">
                {toolsCopy.banner}
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTool.key}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="bg-[#FFFFFF] rounded-[8px] p-[18px] shadow-[0_10px_24px_-16px_rgba(6,38,34,0.14)]"
                >
                  <span className="block text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#966E1B] tabular-nums">
                    0{activeIdx + 1} · {activeTool.subtitle}
                  </span>
                  <strong className="block mt-[4px] text-[19px] leading-[1.25] font-semibold text-[#0A3D37]">
                    {activeTool.title}
                  </strong>
                  <p className="mt-[5px] mx-0 mb-0 text-[15.5px] leading-[1.48] text-[#3F484A]">
                    {activeTool.text}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap gap-[8px]" role="tablist" aria-label={toolsCopy.banner}>
                {toolColumns.map((col, idx) => {
                  const selected = activeIdx === idx
                  return (
                    <button
                      key={col.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIdx(idx)}
                      className={`border-0 rounded-full py-[7px] px-[14px] text-[13.5px] font-semibold cursor-pointer [font:inherit] [transition:background-color_0.2s_ease,color_0.2s_ease] ${
                        selected
                          ? 'bg-[#0A3D37] text-[#FFFFFF]'
                          : 'bg-[rgba(255,255,255,0.78)] text-[#0A3D37] hover:bg-[#FFFFFF]'
                      }`}
                    >
                      0{idx + 1} · {col.subtitle}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="relative z-[1] min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTool.key}
                  initial={{ opacity: 0.4, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <YoutubeLongPlayer title={`${activeTool.title} — ${activeTool.subtitle}`} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-[18px] grid grid-cols-1 @[760px]/pg:grid-cols-3 gap-[16px] items-stretch">
            {toolColumns.map((col, idx) => {
              const ToolIcon = toolIcons[idx] ?? Headset
              const isMid = idx === 1
              const selected = activeIdx === idx
              return (
                <Reveal key={col.key} delay={idx * 0.05} className="flex">
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={selected}
                    className="flex-1 flex text-left border-0 bg-transparent p-0 cursor-pointer [font:inherit]"
                  >
                    <SpotlightCard
                      className={`flex-1 rounded-[8px] overflow-hidden flex flex-col p-[22px] [transition:transform_0.22s_ease,box-shadow_0.22s_ease] hover:-translate-y-[2px] ${
                        isMid ? 'bg-[#EBF3F0]' : 'bg-[#F4F0E5]'
                      } ${
                        selected
                          ? 'shadow-[0_18px_36px_-22px_rgba(6,38,34,0.28)] [border-top:3px_solid_#0A3D37]'
                          : 'shadow-none'
                      }`}
                      spotlightColor={isMid ? 'rgba(27,118,107,0.14)' : 'rgba(230,194,88,0.18)'}
                    >
                      <div className="flex items-center justify-between gap-[10px] mb-[14px]">
                        <IconBadge
                          size={38}
                          radius={8}
                          background={selected ? '#0A3D37' : '#FFFFFF'}
                          color={selected ? '#E6C258' : isMid ? green : darkGold}
                        >
                          <ToolIcon size={19} weight="duotone" />
                        </IconBadge>
                        <span
                          className={`rounded-full py-[4px] px-[10px] text-[12px] font-bold tabular-nums ${
                            selected ? 'bg-[#0A3D37] text-[#E6C258]' : 'bg-[rgba(255,255,255,0.85)] text-[#966E1B]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>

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
                      <p className="mt-0 mx-0 mb-[16px] text-[16.5px] leading-[1.52] text-[#3F484A] text-pretty">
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
                            className="rounded-full bg-[#FFFFFF] text-[#0A3D37] text-[13.5px] leading-[1.35] font-semibold py-[4px] px-[11px]"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </button>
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
