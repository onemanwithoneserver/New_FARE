import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { pickRandomSubset } from '../../../../shared/randomSelection'
import { SmartLink } from '../../../../shared/SmartLink'
import { EASE } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { heroContent, networkNodes } from './data'

export default function HireChannelPartnerHeroDesktop() {
  const [lineTargets, setLineTargets] = useState<number[]>([])
  const [selectedSet, setSelectedSet] = useState<Set<number>>(() => new Set())
  const [roundKey, setRoundKey] = useState(0)

  useEffect(() => {
    let revealTimer = 0
    let resetTimer = 0

    const runWave = () => {
      const picks = pickRandomSubset(networkNodes.length, 0.5)
      setLineTargets(picks)
      setSelectedSet(new Set())
      setRoundKey((k) => k + 1)

      revealTimer = window.setTimeout(() => {
        setSelectedSet(new Set(picks))
      }, 420)

      resetTimer = window.setTimeout(() => {
        setLineTargets([])
        setSelectedSet(new Set())
      }, 2400)
    }

    const initialTimer = window.setTimeout(runWave, 360)
    const cycleTimer = window.setInterval(runWave, 2750)

    return () => {
      window.clearTimeout(initialTimer)
      window.clearTimeout(revealTimer)
      window.clearTimeout(resetTimer)
      window.clearInterval(cycleTimer)
    }
  }, [])

  return (
    <section className="p-0">
      <div
        className="zh w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        <div
          aria-hidden="true"
          className="zw absolute right-0 top-0 bottom-0 w-[50%] [mask-image:linear-gradient(90deg,transparent,#000_30%)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_30%)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 900 880"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full"
          >
            {networkNodes.map((n) => (
              <path
                key={`line-${n.x}-${n.y}`}
                d={`M520 440L${n.x} ${n.y}`}
                stroke="#8FC7BE"
                strokeWidth="1.2"
                opacity="0.22"
              />
            ))}
            {lineTargets.map((idx, orderIdx) => {
              const n = networkNodes[idx]
              if (!n) return null
              return (
                <motion.path
                  key={`active-line-${roundKey}-${idx}`}
                  d={`M520 440L${n.x} ${n.y}`}
                  stroke="#E6C258"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.35 }}
                  animate={{ pathLength: 1, opacity: 0.92 }}
                  transition={{ duration: 0.38, delay: orderIdx * 0.02, ease: 'easeOut' }}
                />
              )
            })}
            {networkNodes.map((n, idx) => {
              const isSelected = selectedSet.has(idx)
              const headR = n.r * 0.304
              const headY = n.y - n.r * 0.33
              const shoulderY = n.y + n.r * 0.58
              const shoulderX = n.r * 0.53
              return (
                <g key={`node-${n.x}-${n.y}`}>
                  {isSelected && (
                    <motion.circle
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill="none"
                      stroke="#E6C258"
                      strokeWidth="1.8"
                      initial={{ r: n.r, opacity: 0.7 }}
                      animate={{ r: n.r + 16, opacity: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                  <circle cx={n.x} cy={n.y} r={n.r} fill="#0D433D" />
                  <g
                    opacity={isSelected ? 1 : 0.34}
                    stroke={isSelected ? '#E6C258' : '#8FC7BE'}
                    strokeWidth={isSelected ? 2.2 : 1.5}
                    strokeLinecap="round"
                    fill="none"
                  >
                    <circle cx={n.x} cy={n.y} r={n.r} fill={isSelected ? 'rgba(230,194,88,.16)' : 'none'} />
                    <circle cx={n.x} cy={headY} r={headR} />
                    <path
                      d={`M${(n.x - shoulderX).toFixed(1)} ${shoulderY.toFixed(1)}c2 -13 10 -18 ${shoulderX.toFixed(1)} -18s${(shoulderX - 2).toFixed(1)} 5 ${shoulderX.toFixed(1)} 18`}
                    />
                  </g>
                  {isSelected && (
                    <motion.g
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      style={{ transformOrigin: `${n.x + 27}px ${n.y - 27}px` }}
                    >
                      <circle cx={n.x + 27} cy={n.y - 27} r="13" fill="#E6C258" />
                      <path
                        d={`M${n.x + 21} ${n.y - 26.5}l4.2 4.2 7.8 -8.3`}
                        fill="none"
                        stroke="#0A3D37"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.g>
                  )}
                </g>
              )
            })}
            <motion.circle
              cx="520"
              cy="440"
              r="62"
              fill="none"
              stroke="#E6C258"
              strokeWidth="2"
              animate={{ r: [62, 134], opacity: [0.5, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
            />
            <circle cx="520" cy="440" r="62" fill="#E6C258" />
            <g fill="none" stroke="#0A3D37" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M494 468v-50l26 -13 26 13v50zM513 468v-15h14v15M508 430h.1M532 430h.1M508 443h.1M532 443h.1" />
            </g>
          </svg>
        </div>

        <div className="max-w-[1296px] my-0 mx-auto box-border relative z-[2]">
          <motion.div
            className="zhi relative z-[2]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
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
            <p className="mt-[22px] mx-0 mb-[28px] max-w-[480px] text-[21px] leading-[1.55] text-[#E6DCC4] text-pretty">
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
        </div>
      </div>

      <div className="max-w-[1296px] my-0 mx-auto box-border relative z-[3] py-0 px-[clamp(20px,3.4cqw,48px)]">
        <div className="zhf relative">
          <div className="relative bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_4px_12px_-4px_rgba(6,38,34,0.06),0_22px_42px_-20px_rgba(6,38,34,0.18)]">
            <ul className="zau m-0 grid">
              {heroContent.jumpCards.map((card) => (
                <li key={card.label} className="list-none grid">
                  <SpotlightCard spotlightColor="rgba(230,194,88,0.14)" className="rounded-[8px] flex">
                    <SmartLink
                      className="zal flex-1 flex flex-col no-underline text-[#0A3D37] [border-top:4px_solid_#E6C258] pt-[16px] px-[8px] pb-[6px]"
                      href={card.href}
                    >
                      <span className="text-[17px] leading-[1.35] font-semibold text-[#966E1B]">{card.label}</span>
                      <span
                        className="zqt mt-[9px] mx-0 mb-[14px] text-[clamp(22px,1.9cqw,27px)] leading-[1.2] font-semibold tracking-[-0.018em] text-balance"
                      >
                        {card.quote}
                      </span>
                      <span
                        className="zak mt-auto text-[17px] leading-[1.4] font-semibold [text-decoration:underline_2px] underline-offset-[5px]"
                      >
                        {card.action}
                      </span>
                    </SmartLink>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
