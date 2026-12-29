import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { pickConnectedTreeSubset } from '../../../../shared/randomSelection'
import { EASE } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { heroContent, treeBranches, treeNodes } from './data'

const branchTargetMap: Record<number, string> = {
  1: 'M310 96V150H105V204',
  2: 'M105 276V329H39V382',
  3: 'M105 276V329H105V382',
  4: 'M105 276V329H171V382',
  5: 'M310 96V150H310V204',
  6: 'M310 276V329H244V382',
  7: 'M310 276V329H310V382',
  8: 'M310 276V329H376V382',
  9: 'M310 96V150H515V204',
  10: 'M515 276V329H449V382',
  11: 'M515 276V329H515V382',
  12: 'M515 276V329H581V382',
}

export default function HireAssociatesHeroDesktop() {
  const [lineNodes, setLineNodes] = useState<number[]>([])
  const [selectedSet, setSelectedSet] = useState<Set<number>>(() => new Set())
  const [roundKey, setRoundKey] = useState(0)

  useEffect(() => {
    let revealLeadTimer = 0
    let revealChildTimer = 0
    let resetTimer = 0

    const runWave = () => {
      const picks = pickConnectedTreeSubset()
      setLineNodes(picks)
      setSelectedSet(new Set())
      setRoundKey((k) => k + 1)

      revealLeadTimer = window.setTimeout(() => {
        const leads = picks.filter((id) => id === 1 || id === 5 || id === 9)
        setSelectedSet(new Set(leads))
      }, 280)

      revealChildTimer = window.setTimeout(() => {
        setSelectedSet(new Set(picks))
      }, 540)

      resetTimer = window.setTimeout(() => {
        setLineNodes([])
        setSelectedSet(new Set())
      }, 2500)
    }

    const initialTimer = window.setTimeout(runWave, 360)
    const cycleTimer = window.setInterval(runWave, 2850)

    return () => {
      window.clearTimeout(initialTimer)
      window.clearTimeout(revealLeadTimer)
      window.clearTimeout(revealChildTimer)
      window.clearTimeout(resetTimer)
      window.clearInterval(cycleTimer)
    }
  }, [])

  return (
    <section className="p-0">
      <div
        className="zh tzh w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        <div className="thr max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <div className="mt-0 mx-0 mb-[18px]">
                <AnimatedShinyPill>{heroContent.eyebrow}</AnimatedShinyPill>
                <span className="block mt-[8px] text-[17px] leading-[1.4] font-normal text-[#E6DCC4]">
                  {heroContent.eyebrowSub}
                </span>
              </div>
              <h1
                className="m-0 font-semibold tracking-[-0.018em] text-[clamp(34px,4.1cqw,58px)] leading-[1.06] text-[#FFFFFF] text-balance"
              >
                {heroContent.titleLead}
                <BlurText delay={0.14} className="block text-[#E6C258]">
                  {heroContent.titleAccent}
                </BlurText>
              </h1>
              <p className="mt-[22px] mx-0 mb-[28px] max-w-[480px] text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty">
                {heroContent.intro}
              </p>
              <div className="flex flex-wrap gap-[12px]">
                <Button href={heroContent.primaryCta.href} tone="gold" external>
                  {heroContent.primaryCta.label}
                </Button>
                <Button href={heroContent.secondaryCta.href} tone="ghost" arrow={false}>
                  {heroContent.secondaryCta.label}
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="ptr"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            >
              <svg aria-hidden="true" viewBox="0 0 620 446" className="block w-full h-auto">
                {treeBranches.map((b) => (
                  <path
                    key={b.d}
                    d={b.d}
                    fill="none"
                    stroke="#8FC7BE"
                    strokeWidth="1.5"
                    opacity="0.34"
                    strokeLinejoin="round"
                    strokeDasharray="4 6"
                  />
                ))}
                {lineNodes.map((nodeIdx) => {
                  const branchPath = branchTargetMap[nodeIdx]
                  if (!branchPath) return null
                  const isLead = nodeIdx === 1 || nodeIdx === 5 || nodeIdx === 9
                  return (
                    <motion.path
                      key={`tree-line-${roundKey}-${nodeIdx}`}
                      d={branchPath}
                      fill="none"
                      stroke="#E6C258"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0.45 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: isLead ? 0 : 0.24, ease: 'easeOut' }}
                    />
                  )
                })}
                {treeNodes.map((n, idx) => {
                  const isSelected = selectedSet.has(idx)
                  const isOrigin = idx === 0
                  const headR = n.r * 0.266
                  const headY = n.cy - n.r * 0.266
                  const bodyW = n.r * 0.466
                  const bodyY = n.cy + n.r * 0.566
                  const arcR = n.r * 0.366
                  return (
                    <g
                      key={`${n.cx}-${n.cy}`}
                      fill="none"
                      stroke={isSelected ? '#E6C258' : isOrigin && lineNodes.length > 0 ? '#E6C258' : '#8FC7BE'}
                      strokeWidth={isSelected ? 2.6 : 1.7}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={isSelected ? 1 : isOrigin ? 0.72 : 0.48}
                    >
                      {isSelected && (
                        <motion.circle
                          cx={n.cx}
                          cy={n.cy}
                          r={n.r}
                          stroke="#E6C258"
                          strokeWidth="1.6"
                          initial={{ r: n.r, opacity: 0.7 }}
                          animate={{ r: n.r + 12, opacity: 0 }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                        />
                      )}
                      <circle
                        cx={n.cx}
                        cy={n.cy}
                        r={n.r}
                        fill={isSelected ? '#1B4A3F' : '#0E433D'}
                        strokeDasharray={isSelected ? undefined : '4 6'}
                      />
                      <circle cx={n.cx} cy={headY} r={headR} />
                      <path
                        d={`M${(n.cx - bodyW).toFixed(1)} ${bodyY.toFixed(1)}v-${(n.r * 0.066).toFixed(1)}a${arcR.toFixed(1)} ${arcR.toFixed(1)} 0 0 1 ${arcR.toFixed(1)} -${arcR.toFixed(1)}h${(n.r * 0.2).toFixed(1)}a${arcR.toFixed(1)} ${arcR.toFixed(1)} 0 0 1 ${arcR.toFixed(1)} ${arcR.toFixed(1)}v${(n.r * 0.066).toFixed(1)}`}
                      />
                    </g>
                  )
                })}
              </svg>
              <p className="mt-[18px] mx-0 mb-0 flex flex-wrap gap-y-[6px] gap-x-[26px] justify-center">
                <span className="inline-flex gap-[9px] items-center text-[16px] leading-[1.4] text-[#E6DCC4]">
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" className="flex-none">
                    <circle cx="10" cy="10" r="8" fill="none" stroke="#E6C258" strokeWidth="2.2" />
                  </svg>
                  {heroContent.legendActive}
                </span>
                <span className="inline-flex gap-[9px] items-center text-[16px] leading-[1.4] text-[#E6DCC4]">
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" className="flex-none">
                    <circle cx="10" cy="10" r="8" fill="none" stroke="#8FC7BE" strokeWidth="2.2" strokeDasharray="3 3.2" />
                  </svg>
                  {heroContent.legendLeft}
                </span>
              </p>
            </motion.div>
          </div>
      </div>

      <div className="max-w-[1296px] my-0 mx-auto box-border relative z-[3] py-0 px-[clamp(20px,3.4cqw,48px)]">
        <div className="zhf relative">
          <div className="tsc relative bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_4px_12px_-4px_rgba(6,38,34,0.06),0_22px_42px_-20px_rgba(6,38,34,0.18)]">
            <p className="mt-0 mx-0 mb-[18px] text-[17px] leading-[1.4] font-semibold text-[#966E1B]">{heroContent.familiarLabel}</p>
            <ul className="z3b m-0 p-0 grid">
              {heroContent.familiarItems.map((item) => (
                <li key={item.title} className="list-none flex">
                  <SpotlightCard
                    spotlightColor="rgba(230,194,88,0.14)"
                    className="flex-1 [border-top:4px_solid_#E6C258] pt-[16px] px-[8px] pb-[4px] rounded-t-none rounded-b-[8px]"
                  >
                    <h3 className="m-0 text-[#0A3D37] text-[23px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                      {item.title}
                    </h3>
                    <p className="mt-[5px] mx-0 mb-0 text-[17px] leading-[1.55] text-[#3F484A] text-pretty">{item.body}</p>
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
