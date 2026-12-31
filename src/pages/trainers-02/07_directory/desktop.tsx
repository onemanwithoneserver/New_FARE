import { Check } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { Reveal } from '../../../shared/motion'
import { EASE } from '../../../shared/theme'
import { YoutubeLongPlayer } from '../../../shared/YoutubeVideoShowcase'
import { directoryContent } from './data'

export default function TrainersDirectoryDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 overflow-hidden">
      <Reveal>
        <div
          className="max-w-[1296px] my-0 mx-auto box-border bg-[#EBF3F0] [border:1px_solid_rgba(10,61,55,0.09)] [border-top:3px_solid_#E6C258] rounded-[8px] py-[clamp(30px,3.4cqw,48px)] px-[clamp(20px,4cqw,52px)] grid grid-cols-1 @[880px]/pg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-y-[28px] gap-x-[clamp(28px,4cqw,56px)] items-center"
        >
          <div>
            <p className="mt-0 mx-0 mb-[8px] text-[16.5px] leading-[1.4] font-semibold text-[#966E1B]">
              {directoryContent.eyebrow}
            </p>
            <h2
              className="m-0 text-[#0A3D37] font-semibold tracking-[-0.02em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
            >
              {directoryContent.title}
            </h2>
            <p className="mt-[14px] mx-0 mb-[22px] text-[18.5px] leading-[1.55] text-[#3F484A] text-pretty">
              {directoryContent.intro}
            </p>
            <ul className="m-0 p-0 grid gap-[12px]">
              {directoryContent.bullets.map((bullet, idx) => (
                <motion.li
                  key={bullet}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.32, delay: idx * 0.06, ease: EASE }}
                  className="list-none flex gap-[11px] items-start text-[17.5px] leading-[1.45] font-semibold text-[#0A3D37]"
                >
                  <span className="flex-none w-[24px] h-[24px] mt-[2px] rounded-full bg-[#FFFFFF] [border:1px_solid_rgba(150,110,27,0.22)] inline-flex items-center justify-center">
                    <Check aria-hidden="true" size={14} weight="bold" className="text-[#966E1B] block" />
                  </span>
                  <span>{bullet}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 flex flex-col gap-[12px]">
            <div className="flex items-center justify-between gap-[10px]">
              <span className="text-[15px] leading-[1.3] font-semibold text-[#0A3D37]">
                {directoryContent.windowTitle}
              </span>
              <span className="rounded-full bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.1)] text-[#966E1B] text-[13px] leading-[1.3] font-semibold py-[4px] px-[12px]">
                {directoryContent.badge}
              </span>
            </div>
            <YoutubeLongPlayer title={directoryContent.windowTitle} />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
