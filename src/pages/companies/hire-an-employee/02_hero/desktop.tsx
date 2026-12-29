import { CheckCircle, SealCheck, UserCircle } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../../shared/AnimatedUI'
import { EASE } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { ApplicantListShowcase } from './ApplicantListShowcase'
import { candidateLaneA, candidateLaneB, heroContent, type InfiniteCandidateCard } from './data'

function ApplicantStreamCard({ card, accent }: { card: InfiniteCandidateCard; accent: boolean }) {
  return (
    <div
      className={`box-border rounded-[8px] py-[13px] px-[15px] shadow-[0_14px_28px_-18px_rgba(4,24,22,0.55)] ${(accent) ? "bg-[rgba(255,255,255,0.96)]" : "bg-[rgba(9,54,49,0.88)]"} ${(accent) ? "text-[#0A3D37]" : "text-[#FFFFFF]"} ${(accent) ? "[border:1px_solid_rgba(255,255,255,0.4)]" : "[border:1px_solid_rgba(143,199,190,0.28)]"}`}
    >
      <div className="flex items-center justify-between gap-[8px] mb-[8px]">
        <div className="flex items-center gap-[8px] min-w-0">
          <span
            aria-hidden="true"
            className={`w-[32px] h-[32px] rounded-full inline-flex items-center justify-center flex-none ${(accent) ? "bg-[#DFF0EC]" : "bg-[rgba(230,194,88,0.16)]"} ${(accent) ? "text-[#0A3D37]" : "text-[#E6C258]"}`}
          >
            <UserCircle size={19} weight="duotone" />
          </span>
          <div className="min-w-0">
            <p className="m-0 text-[14.5px] leading-[1.25] font-semibold tracking-[-0.018em] overflow-hidden text-ellipsis whitespace-nowrap">
              {card.name}
            </p>
            <p className={`mt-[1px] mx-0 mb-0 text-[12.5px] leading-[1.3] overflow-hidden text-ellipsis whitespace-nowrap ${(accent) ? "text-[#3F484A]" : "text-[#B9DDD8]"}`}>
              {card.role}
            </p>
          </div>
        </div>
        <span
          className={`rounded-full text-[12px] font-bold py-[3px] px-[8px] flex-none ${(accent) ? "bg-[#FBF3DB]" : "bg-[rgba(230,194,88,0.2)]"} ${(accent) ? "text-[#0A3D37]" : "text-[#E6C258]"}`}
        >
          {card.match}
        </span>
      </div>
      <p className={`m-0 text-[12.5px] leading-[1.35] ${(accent) ? "text-[#3F484A]" : "text-[#E6DCC4]"}`}>
        {card.exp} · {card.area}
      </p>
      <p className={`mt-[8px] mx-0 mb-0 inline-flex items-center gap-[5px] text-[12px] font-semibold ${(accent) ? "text-[#1B766B]" : "text-[#E6C258]"}`}>
        {accent ? <SealCheck aria-hidden="true" size={14} weight="fill" /> : <CheckCircle aria-hidden="true" size={14} weight="fill" />}
        <span>Identity checked</span>
      </p>
    </div>
  )
}

export default function HireEmployeeHeroDesktop() {
  const loopA = [...candidateLaneA, ...candidateLaneA]
  const loopB = [...candidateLaneB, ...candidateLaneB]

  return (
    <section className="p-0">
      <div
        className="zh tzh w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        <div className="thr max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative z-[2]"
          >
            <p className="mt-0 mx-0 mb-[18px]">
              <AnimatedShinyPill>{heroContent.eyebrow}</AnimatedShinyPill>
            </p>
            <h1
              className="m-0 font-semibold tracking-[-0.018em] text-[clamp(34px,4.1cqw,58px)] leading-[1.06] text-[#FFFFFF]"
            >
              <span className="hl">{heroContent.line1}</span>
              <span className="hl">{heroContent.line2}</span>
              <BlurText delay={0.14} className="block text-[#E6C258]">
                {heroContent.highlightLead}
                <span className="whitespace-nowrap">{heroContent.highlightNoWrap}</span>
              </BlurText>
            </h1>
            <p className="mt-[22px] mx-0 mb-[28px] max-w-[480px] text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty">
              {heroContent.intro}
            </p>
            <div className="flex flex-wrap gap-[12px]">
              <Button href={heroContent.primaryCta.href} tone="gold">
                {heroContent.primaryCta.label}
              </Button>
              <Button href={heroContent.secondaryCta.href} tone="ghost" arrow={false}>
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            aria-label={heroContent.imageAlt}
            className="relative h-[368px] overflow-hidden grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[12px] [mask-image:linear-gradient(180deg,transparent,#000_14%,#000_86%,transparent)] [-webkit-mask-image:linear-gradient(180deg,transparent,#000_14%,#000_86%,transparent)]"
          >
            <div className="overflow-hidden relative">
              <motion.div
                animate={{ y: ['0%', '-50%'] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="grid gap-[12px]"
              >
                {loopA.map((card, i) => (
                  <ApplicantStreamCard key={`a-${card.name}-${i}`} card={card} accent={i % 2 === 0} />
                ))}
              </motion.div>
            </div>

            <div className="overflow-hidden relative">
              <motion.div
                animate={{ y: ['-50%', '0%'] }}
                transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                className="grid gap-[12px]"
              >
                {loopB.map((card, i) => (
                  <ApplicantStreamCard key={`b-${card.name}-${i}`} card={card} accent={i % 2 === 1} />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1296px] my-0 mx-auto box-border relative z-[3] py-0 px-[clamp(20px,3.4cqw,48px)]">
        <motion.figure
          className="sub-zhf m-0 relative"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
        >
          <div className="relative bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] overflow-hidden shadow-[0_4px_12px_-4px_rgba(6,38,34,0.06),0_22px_42px_-20px_rgba(6,38,34,0.18)]">
            <ApplicantListShowcase />
          </div>
          <figcaption className="mt-[13px] text-[15px] leading-[1.5] text-[#3F484A]">{heroContent.caption}</figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
