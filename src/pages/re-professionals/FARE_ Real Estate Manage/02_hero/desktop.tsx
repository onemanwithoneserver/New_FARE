import { Buildings, ChalkboardTeacher, UserCircleCheck } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import { AnimatedShinyPill, BlurText, SpotlightCard } from '../../../../shared/AnimatedUI'
import { FareLearningHeroExperience, HomeSpeechBubbleBackdrop } from '../../../../shared/HomeLearningHeroVisual'
import { darkGold, EASE } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge } from '../../../../shared/ui'
import { audiences, hero } from './data'

const audienceIcons = [UserCircleCheck, Buildings, ChalkboardTeacher]

function scrollToAnchor(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  e.preventDefault()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(href.slice(1))?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}

export default function HeroDesktop() {
  const { selectedIds, allAnswered, illustration } = FareLearningHeroExperience()

  return (
    <section className="p-0">
      <div
        className="zh zh-full w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <HomeSpeechBubbleBackdrop selectedIds={selectedIds} allAnswered={allAnswered} />

        <div
          className="zhero-grid max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center"
        >
          <motion.div
            className="zhi relative z-[2] max-w-none"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p className="mt-0 mx-0 mb-[18px]">
              <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
            </p>
            <h1
              className="m-0 font-semibold tracking-[-0.02em] text-[clamp(34px,4.1cqw,58px)] leading-[1.07] text-[#FFFFFF] text-balance"
            >
              {hero.headline.map((text) => (
                <span key={text} className="block">
                  {text}
                </span>
              ))}
              <BlurText delay={0.14} className="block text-[#E6C258]">
                {hero.highlight}
              </BlurText>
            </h1>
            <p
              className="mt-[22px] mx-0 mb-[30px] max-w-[490px] text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty"
            >
              {hero.intro}
            </p>
            <div className="flex flex-wrap gap-[12px]">
              <Button href={hero.register.href} tone="gold">
                {hero.register.label}
              </Button>
              <Button href={hero.quiz.href} tone="ghost" arrow={false}>
                {hero.quiz.label}
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="zh-visual relative justify-self-end w-full max-w-[640px]"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          >
            {illustration}
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1296px] my-0 mx-auto box-border relative z-[3] py-0 px-[clamp(20px,3.4cqw,48px)]">
        <motion.div
          className="zhf relative mt-[-116px] mx-0 mb-0 bg-[rgba(255,255,255,0.98)] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_18px_42px_-24px_rgba(6,38,34,0.18)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
        >
          <ul
            className="zau m-0 grid"
          >
            {audiences.map((audience, idx) => {
              const IconComp = audienceIcons[idx] ?? UserCircleCheck
              return (
                <li key={audience.label} className="list-none grid">
                  <SpotlightCard spotlightColor="rgba(230, 194, 88, 0.14)" className="rounded-[8px] flex">
                    <a
                      className="zal flex-1 flex flex-col no-underline text-[#0A3D37] [border-top:3px_solid_#E6C258] pt-[16px] px-[8px] pb-[6px] rounded-t-none rounded-b-[8px]"
                      href={audience.href}
                      onClick={scrollToAnchor}
                    >
                      <span className="inline-flex items-center gap-[9px]">
                        <IconBadge size={34} radius={8} background="#FBF3DB" color={darkGold}>
                          <IconComp size={18} weight="duotone" />
                        </IconBadge>
                        <span className="text-[16.5px] leading-[1.35] font-semibold text-[#966E1B]">{audience.label}</span>
                      </span>
                      <span
                        className="mt-[12px] mx-0 mb-[16px] text-[clamp(21px,1.85cqw,26px)] leading-[1.22] font-semibold tracking-[-0.018em] text-balance"
                      >
                        {audience.quote}
                      </span>
                      <span
                        className="zak mt-auto inline-flex items-center gap-[7px] text-[16.5px] leading-[1.4] font-semibold text-[#0A3D37] underline decoration-[1.75px] underline-offset-[5px]"
                      >
                        <span>{audience.action}</span>
                        <ArrowIcon size={15} />
                      </span>
                    </a>
                  </SpotlightCard>
                </li>
              )
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
