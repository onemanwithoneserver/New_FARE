import {
  Buildings,
  ClipboardText,
  Clock,
  Handshake,
  Megaphone,
  PhoneCall,
  Sparkle,
  Target,
  UserCircle,
} from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { LottieVerifiedPulse } from '../../../../shared/AnimatedIllustrations'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { darkGold, EASE } from '../../../../shared/theme'
import { Button, IconBadge } from '../../../../shared/ui'
import { hero, highlightsStrip, profileCards } from './data'

const stripIcons = [Sparkle, Buildings, Target]
const cardIcons = [Handshake, PhoneCall, Megaphone, ClipboardText]

export default function FindAJobHeroDesktop() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % profileCards.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [paused])

  const activeCard = profileCards[activeIdx]
  const ActiveCardIcon = cardIcons[activeIdx] ?? UserCircle

  return (
    <section className="p-0">
      <div
        className="zh tzh w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        <div className="thr max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            <p className="mt-0 mx-0 mb-[18px]">
              <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
            </p>
            <h1
              className="m-0 font-semibold tracking-[-0.02em] text-[clamp(34px,4.1cqw,58px)] leading-[1.07] text-[#FFFFFF] text-balance"
            >
              {hero.headlineLead}
              <BlurText delay={0.14} className="block text-[#E6C258]">
                {hero.headlineHighlight}
              </BlurText>
            </h1>
            <p className="mt-[22px] mx-0 mb-[28px] max-w-[480px] text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty">
              {hero.intro}
            </p>
            <div className="flex flex-wrap gap-[12px]">
              <Button href={hero.primaryCta.href} tone="gold">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} tone="ghost" arrow={false}>
                {hero.secondaryCta.label}
              </Button>
            </div>
            <p className="mt-[18px] mx-0 mb-0 flex gap-[9px] items-center text-[16.5px] leading-[1.4] font-semibold text-[#E6C258]">
              <Clock aria-hidden="true" size={20} weight="duotone" className="text-[#E6C258] flex-none" />
              <span>{hero.earlyNote}</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative min-w-0"
          >
            <div
              className="flex flex-wrap gap-[6px] mb-[14px]"
            >
              {profileCards.map((card, idx) => {
                const selected = idx === activeIdx
                const TabIcon = cardIcons[idx] ?? UserCircle
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`inline-flex items-center gap-[6px] rounded-full py-[6px] px-[12px] [font-family:inherit] text-[13px] font-semibold cursor-pointer [transition:all_0.2s_ease] ${(selected) ? "[border:1px_solid_#E6C258]" : "[border:1px_solid_rgba(255,255,255,0.16)]"} ${(selected) ? "bg-[rgba(230,194,88,0.18)]" : "bg-[rgba(255,255,255,0.06)]"} ${(selected) ? "text-[#E6C258]" : "text-[#D9E3DF]"}`}
                  >
                    <TabIcon aria-hidden="true" size={14} weight="duotone" />
                    <span>{card.roleType}</span>
                  </button>
                )
              })}
            </div>

            <div className="relative pt-[12px] pr-[14px] pb-[18px]">
              {[3, 2, 1].map((offset) => {
                const bgIdx = (activeIdx + offset) % profileCards.length
                const bgCard = profileCards[bgIdx]
                return (
                  <div
                    key={bgCard.id}
                    aria-hidden="true"
                    className={`absolute rounded-[8px] [border:1px_solid_rgba(255,255,255,0.14)] [transition:transform_0.35s_ease,opacity_0.35s_ease] pointer-events-none ${offset === 1 ? 'bg-[rgba(251,249,244,0.22)]' : offset === 2 ? 'bg-[rgba(91,183,173,0.16)]' : 'bg-[rgba(230,194,88,0.12)]'}`} style={{ left: offset * 5, right: (3 - offset) * 5, top: offset * 4, bottom: (3 - offset) * 6, transform: `translateY(${offset * 7}px) scale(${1 - offset * 0.025})` }}
                  />
                )
              })}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="relative z-[2] box-border bg-[#FFFFFF] text-[#0A3D37] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] pt-[22px] px-[24px] pb-[20px] shadow-[0_24px_48px_-20px_rgba(4,24,22,0.52)]"
                >
                  <div className="flex items-center justify-between gap-[10px] mb-[14px]">
                    <span className="text-[15px] leading-[1.35] font-semibold text-[#966E1B]">{activeCard.roleType}</span>
                    <span
                      className="rounded-full text-[#0A3D37] text-[13px] font-semibold py-[4px] px-[10px]" style={{ background: activeCard.tint }}
                    >
                      {activeCard.score}
                    </span>
                  </div>

                  <div className="flex gap-[14px] items-center mb-[16px]">
                    <span
                      aria-hidden="true"
                      className="flex-none w-[52px] h-[52px] rounded-full text-[#0A3D37] inline-flex items-center justify-center" style={{ background: activeCard.tint }}
                    >
                      <ActiveCardIcon size={26} weight="duotone" />
                    </span>
                    <div>
                      <p className="m-0 text-[21.5px] leading-[1.2] font-semibold tracking-[-0.018em]">{activeCard.name}</p>
                      <p className="mt-[3px] mx-0 mb-0 text-[15.5px] leading-[1.4] text-[#3F484A]">{activeCard.subtitle}</p>
                    </div>
                  </div>

                  <ul className="m-0 p-0">
                    {activeCard.highlights.map((item) => (
                      <li
                        key={item}
                        className="list-none [border-top:1px_solid_rgba(10,61,55,0.12)] py-[8px] px-0 text-[16px] leading-[1.38] font-semibold text-[#0A3D37]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-[10px] mx-0 mb-0 flex items-center justify-between gap-[10px]">
                    <p className="m-0 flex gap-[8px] items-center text-[15px] leading-[1.4] font-semibold text-[#0A3D37]">
                      <LottieVerifiedPulse size={26} />
                      <span>{activeCard.badge}</span>
                    </p>
                    <span className="text-[13px] font-semibold text-[#3F484A]">
                      {activeIdx + 1} / {profileCards.length}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1296px] my-0 mx-auto box-border relative z-[3] py-0 px-[clamp(20px,3.4cqw,48px)]">
        <motion.div
          className="sub-zhf relative"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.14, ease: EASE }}
        >
          <div className="tsc relative bg-[#FFFFFF] rounded-[8px] shadow-[0_4px_12px_-4px_rgba(6,38,34,0.06),0_22px_42px_-20px_rgba(6,38,34,0.18)]">
            <ol className="z3b m-0 p-0 grid">
              {highlightsStrip.map((item, idx) => {
                const StripIcon = stripIcons[idx] ?? Sparkle
                return (
                  <li key={item.title} className="list-none flex">
                    <SpotlightCard
                      spotlightColor="rgba(230,194,88,0.14)"
                      className="flex-1 [border-top:3px_solid_#E6C258] pt-[16px] px-[8px] pb-[4px] rounded-t-none rounded-b-[8px]"
                    >
                      <div className="flex items-center gap-[10px]">
                        <IconBadge size={34} radius={8} background="#FBF3DB" color={darkGold}>
                          <StripIcon size={17} weight="duotone" />
                        </IconBadge>
                        <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">{item.title}</h3>
                      </div>
                      <p className="mt-[8px] mx-0 mb-0 text-[16.5px] leading-[1.55] text-[#3F484A] text-pretty">{item.text}</p>
                    </SpotlightCard>
                  </li>
                )
              })}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
