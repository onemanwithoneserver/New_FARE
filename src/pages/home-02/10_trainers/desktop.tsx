import { ArrowsClockwise, ChalkboardTeacher, Handshake, Medal, Sparkle, TrendUp, UsersThree, Wrench } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold, EASE, green } from '../../../shared/theme'
import { ArrowIcon, Button, IconBadge, LineList } from '../../../shared/ui'
import { YoutubeShortPlayer } from '../../../shared/YoutubeVideoShowcase'
import { intro, journey, journeyTitle, models, modelsTitle, path, powers, powerTitle, talk } from './data'

const journeyIcons = [ChalkboardTeacher, ArrowsClockwise, Handshake, TrendUp]
const powerIcons = [UsersThree, Wrench, Sparkle]
const modelIcons = [Medal, Handshake]

const journeyToneClasses = [
  'bg-[#0A3D37] text-[#FFFFFF]',
  'bg-[#2F7F76] text-[#FFFFFF]',
  'bg-[#5BB7AD] text-[#0A3D37]',
  'bg-[#ECE5D3] text-[#0A3D37]',
]

const modelToneClasses = ['bg-[#FBF3DB]', 'bg-[#E8F2EF]']

export default function TrainersDesktop() {
  return (
    <section className="pt-[clamp(36px,3.6cqw,56px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="bg-[#EBF3F0] rounded-[8px] p-[clamp(24px,3cqw,42px)] grid gap-[clamp(24px,2.8cqw,36px)]">
            <div className="grid grid-cols-1 @[880px]/pg:grid-cols-[minmax(0,1fr)_220px] gap-[clamp(22px,3cqw,40px)] items-center">
              <div className="min-w-0 grid gap-[18px]">
                <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(26px,2.55cqw,36px)] leading-[1.14]">
                  {intro}
                </h2>

                <div>
                  <p className="mt-0 mx-0 mb-[10px] text-[14.5px] leading-[1.35] font-semibold text-[#966E1B]">
                    {journeyTitle}
                  </p>
                  <ol className="m-0 p-0 grid grid-cols-2 @[560px]/pg:grid-cols-4 gap-[8px]">
                    {journey.map(({ label }, i) => {
                      const StepIcon = journeyIcons[i] ?? ChalkboardTeacher
                      return (
                        <motion.li
                          key={label}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false, amount: 0.2 }}
                          transition={{ duration: 0.34, delay: i * 0.06, ease: EASE }}
                          whileHover={{ y: -2 }}
                          className={`list-none rounded-[4px] py-[14px] px-[12px] text-center text-[15.5px] leading-[1.28] font-semibold flex flex-col items-center justify-center gap-[7px] [transition:box-shadow_0.22s_ease] hover:shadow-[0_10px_22px_-14px_rgba(6,38,34,0.3)] ${journeyToneClasses[i] ?? journeyToneClasses[0]}`}
                        >
                          <StepIcon aria-hidden="true" size={20} weight="duotone" />
                          <span>{label}</span>
                        </motion.li>
                      )
                    })}
                  </ol>
                </div>

                <div className="flex flex-wrap items-center gap-y-[10px] gap-x-[22px]">
                  <Button href={path.href}>{path.label}</Button>
                  <a
                    href={talk.href}
                    target="_blank"
                    rel="noopener"
                    className="fare-link inline-flex items-center gap-[8px] min-h-[44px] text-[#966E1B] text-[17.5px] leading-[1.35] font-semibold underline-offset-[5px] decoration-[1.75px]"
                  >
                    <span>{talk.label}</span>
                    <ArrowIcon size={16} />
                  </a>
                </div>
              </div>

              <YoutubeShortPlayer title={intro} />
            </div>

            <div>
              <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(21px,1.85cqw,26px)] leading-[1.2]">
                {powerTitle}
              </h3>
              <ul className="mt-[14px] mx-0 mb-0 p-0 grid grid-cols-1 @[760px]/pg:grid-cols-3 gap-[12px]">
                {powers.map((power, i) => {
                  const PowerIcon = powerIcons[i] ?? UsersThree
                  return (
                    <motion.li
                      key={power.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.36, delay: i * 0.06, ease: EASE }}
                      whileHover={{ y: -2 }}
                      className="list-none bg-[#FFFFFF] rounded-[8px] p-[18px] [transition:box-shadow_0.22s_ease] hover:shadow-[0_12px_26px_-18px_rgba(6,38,34,0.2)]"
                    >
                      <IconBadge size={36} radius={8} background="#F4F0E5" color={green} className="mb-[10px]">
                        <PowerIcon size={18} weight="duotone" />
                      </IconBadge>
                      <h4 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(18.5px,1.5cqw,21px)] leading-[1.24]">
                        {power.title}
                      </h4>
                      <p className="text-[16px] leading-[1.5] text-[#3F484A] text-pretty mt-[6px] mx-0 mb-0">
                        {power.text}
                      </p>
                    </motion.li>
                  )
                })}
              </ul>
            </div>

            <div>
              <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(21px,1.85cqw,26px)] leading-[1.2]">
                {modelsTitle}
              </h3>
              <div className="grid grid-cols-1 @[720px]/pg:grid-cols-2 gap-[12px] mt-[14px]">
                {models.map((model, i) => {
                  const ModelIcon = modelIcons[i] ?? Medal
                  return (
                    <SpotlightCard
                      key={model.title}
                      className={`text-[#0A3D37] rounded-[8px] p-[20px] ${modelToneClasses[i] ?? modelToneClasses[0]}`}
                      spotlightColor={i === 0 ? 'rgba(230,194,88,0.18)' : 'rgba(27,118,107,0.14)'}
                    >
                      <div className="flex items-center justify-between gap-[12px] flex-wrap mb-[14px]">
                        <div className="flex items-center gap-[12px]">
                          <IconBadge size={38} radius={8} background="#FFFFFF" color={i === 0 ? darkGold : green}>
                            <ModelIcon size={19} weight="duotone" />
                          </IconBadge>
                          <h4 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.7cqw,24px)] leading-[1.22]">
                            {model.title}
                          </h4>
                        </div>
                        <span className={`text-[13.5px] font-semibold ${i === 0 ? 'text-[#966E1B]' : 'text-[#1B766B]'}`}>
                          {model.note}
                        </span>
                      </div>
                      <LineList className="z2" items={model.points} alpha={0.1} fontSize={16.5} />
                    </SpotlightCard>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="mt-[14px] mx-0 mb-0 text-[18px] leading-[1.48] font-semibold text-[#0A3D37]">
            {talk.text}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
