import { Clock } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../../shared/AnimatedUI'
import { HyderabadRingRouteVisual } from '../../../../shared/HyderabadRingRoute'
import { EASE } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero } from './data'

export default function FreelanceHeroDesktop() {
  return (
    <section className="p-0">
      <div
        className="zh thz w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        <div className="thb frh max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="min-w-0"
            >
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
              <Button href={hero.cta.href} tone="gold">
                {hero.cta.label}
              </Button>
              <p className="mt-[18px] mx-0 mb-0 flex gap-[9px] items-center text-[16.5px] leading-[1.4] font-semibold text-[#E6C258]">
                <Clock aria-hidden="true" size={20} weight="duotone" className="text-[#E6C258] flex-none" />
                <span>{hero.earlyNote}</span>
              </p>
            </motion.div>

            <motion.div
              className="fmp min-w-0 relative"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            >
              <HyderabadRingRouteVisual />
            </motion.div>
        </div>
      </div>
    </section>
  )
}
