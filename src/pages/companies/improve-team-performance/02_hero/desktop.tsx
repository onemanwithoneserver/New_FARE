import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { EASE } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { heroContent } from './data'

function FunnelAvatar({ active }: { active?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      width="38"
      height="38"
      fill="none"
      stroke={active ? '#FFF0B8' : '#E6C258'}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="flex-none block"
    >
      <circle cx="32" cy="32" r="29" />
      <circle cx="32" cy="24" r="8" />
      <path d="M17 49v-2a11 11 0 0 1 11-11h8a11 11 0 0 1 11 11v2" />
    </svg>
  )
}

export default function ImproveTeamHeroDesktop() {
  const [activeStage, setActiveStage] = useState(0)
  const [hoveredStage, setHoveredStage] = useState<number | null>(null)

  useEffect(() => {
    if (hoveredStage !== null) return
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % heroContent.funnelStages.length)
    }, 2200)
    return () => window.clearInterval(timer)
  }, [hoveredStage])

  const currentStage = hoveredStage ?? activeStage

  return (
    <section className="p-0">
      <div
        className="zh tzh w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        <div className="thr max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <p className="mt-0 mx-0 mb-[18px]">
                <AnimatedShinyPill>{heroContent.eyebrow}</AnimatedShinyPill>
              </p>
              <h1
                className="m-0 font-semibold tracking-[-0.018em] text-[clamp(34px,4.1cqw,58px)] leading-[1.06] text-[#FFFFFF] text-balance"
              >
                {heroContent.titleLead}
                <BlurText delay={0.14} className="block text-[#E6C258]">
                  {heroContent.titleAccent}
                </BlurText>
              </h1>
              <p className="mt-[22px] mx-0 mb-[28px] max-w-[460px] text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty">
                {heroContent.intro}
              </p>
              <div className="flex flex-wrap gap-[12px]">
                <Button href={heroContent.primaryCta.href} tone="gold" external>
                  {heroContent.primaryCta.label}
                </Button>
                <Button href={heroContent.secondaryCta.href} tone="ghost" arrow={false} external>
                  {heroContent.secondaryCta.label}
                </Button>
              </div>
            </motion.div>

            <motion.ol
              className="fnl m-0 p-0 grid gap-[9px] [justify-items:center]"
              aria-label={heroContent.funnelAriaLabel}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            >
              {heroContent.funnelStages.map((item, idx) => {
                const isActive = currentStage === idx
                return (
                  <li
                    key={item.stage}
                    className={`${item.className} list-none cursor-pointer`}
                    onMouseEnter={() => setHoveredStage(idx)}
                    onMouseLeave={() => setHoveredStage(null)}
                    onClick={() => setActiveStage(idx)}
                  >
                    <SpotlightCard
                      spotlightColor="rgba(230,194,88,0.16)"
                      className={`box-border rounded-[8px] py-[11px] px-[18px] flex gap-[14px] items-center [transition:background-color_0.25s_ease,border-color_0.25s_ease,transform_0.25s_ease] ${(isActive) ? "bg-[rgba(230,194,88,0.16)]" : "bg-[rgba(255,255,255,0.06)]"} ${(isActive) ? "[border:1px_solid_#E6C258]" : "[border:1px_solid_rgba(255,255,255,0.12)]"} ${(isActive) ? "[transform:scale(1.02)]" : "[transform:scale(1)]"}`}
                    >
                      <FunnelAvatar active={isActive} />
                      <span className="min-w-0">
                        <strong className={`block text-[19px] leading-[1.3] font-semibold ${(isActive) ? "text-[#E6C258]" : "text-[#FFFFFF]"}`}>{item.stage}</strong>
                        <span className="block text-[17px] leading-[1.4] text-[#E6DCC4]">{item.issue}</span>
                      </span>
                    </SpotlightCard>
                  </li>
                )
              })}
            </motion.ol>
          </div>
      </div>

      <div className="max-w-[1296px] my-0 mx-auto box-border relative z-[3] py-0 px-[clamp(20px,3.4cqw,48px)]">
        <div className="zhf relative">
          <div className="tsc relative bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_4px_12px_-4px_rgba(6,38,34,0.06),0_22px_42px_-20px_rgba(6,38,34,0.18)]">
            <p className="mt-0 mx-0 mb-[18px] text-[17px] leading-[1.4] font-semibold text-[#966E1B]">{heroContent.scanLabel}</p>
            <ol className="z3b m-0 p-0 grid">
              {heroContent.scanSteps.map((step) => (
                <li key={step.title} className="list-none flex">
                  <SpotlightCard
                    spotlightColor="rgba(230,194,88,0.14)"
                    className="flex-1 [border-top:4px_solid_#E6C258] pt-[16px] px-[8px] pb-[4px] rounded-t-none rounded-b-[8px]"
                  >
                    <h3 className="m-0 text-[#0A3D37] text-[23px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                      {step.title}
                    </h3>
                    <p className="mt-[5px] mx-0 mb-0 text-[17px] leading-[1.55] text-[#3F484A] text-pretty">{step.body}</p>
                  </SpotlightCard>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
