import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { pickConnectedTreeSubset } from '../../../../shared/randomSelection'
import { darkGold, EASE, gold, green, grey, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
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
    <section style={{ padding: 0 }}>
      <div
        className="zh tzh"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: heroGradient,
          position: 'relative',
          overflow: 'hidden',
          color: '#FFFFFF',
          borderRadius: 0,
        }}
      >
        <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        <div className="thr" style={{ ...wrap, position: 'relative', zIndex: 2, display: 'grid', alignItems: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <div style={{ margin: '0 0 18px' }}>
                <AnimatedShinyPill>{heroContent.eyebrow}</AnimatedShinyPill>
                <span style={{ display: 'block', marginTop: 8, fontSize: 17, lineHeight: 1.4, fontWeight: 400, color: '#E6DCC4' }}>
                  {heroContent.eyebrowSub}
                </span>
              </div>
              <h1
                style={{
                  margin: 0,
                  fontWeight: 600,
                  letterSpacing: tight,
                  fontSize: 'clamp(34px, 4.1cqw, 58px)',
                  lineHeight: 1.06,
                  color: '#FFFFFF',
                  textWrap: 'balance',
                }}
              >
                {heroContent.titleLead}
                <BlurText delay={0.14} style={{ display: 'block', color: gold }}>
                  {heroContent.titleAccent}
                </BlurText>
              </h1>
              <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
                {heroContent.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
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
              <svg aria-hidden="true" viewBox="0 0 620 446" style={{ display: 'block', width: '100%', height: 'auto' }}>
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
              <p style={{ margin: '18px 0 0', display: 'flex', flexWrap: 'wrap', gap: '6px 26px', justifyContent: 'center' }}>
                <span style={{ display: 'inline-flex', gap: 9, alignItems: 'center', fontSize: 16, lineHeight: 1.4, color: '#E6DCC4' }}>
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" style={{ flex: 'none' }}>
                    <circle cx="10" cy="10" r="8" fill="none" stroke="#E6C258" strokeWidth="2.2" />
                  </svg>
                  {heroContent.legendActive}
                </span>
                <span style={{ display: 'inline-flex', gap: 9, alignItems: 'center', fontSize: 16, lineHeight: 1.4, color: '#E6DCC4' }}>
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" style={{ flex: 'none' }}>
                    <circle cx="10" cy="10" r="8" fill="none" stroke="#8FC7BE" strokeWidth="2.2" strokeDasharray="3 3.2" />
                  </svg>
                  {heroContent.legendLeft}
                </span>
              </p>
            </motion.div>
          </div>
      </div>

      <div style={{ ...wrap, position: 'relative', zIndex: 3, padding: '0 clamp(20px, 3.4cqw, 48px)' }}>
        <div className="zhf" style={{ position: 'relative' }}>
          <div className="tsc" style={{ position: 'relative', background: '#FFFFFF', borderRadius: 8, border: '1px solid rgba(10,61,55,0.1)', boxShadow: hairlineShadow }}>
            <p style={{ margin: '0 0 18px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{heroContent.familiarLabel}</p>
            <ul className="z3b" style={{ margin: 0, padding: 0, display: 'grid' }}>
              {heroContent.familiarItems.map((item) => (
                <li key={item.title} style={{ listStyle: 'none', display: 'flex' }}>
                  <SpotlightCard
                    spotlightColor="rgba(230,194,88,0.14)"
                    style={{ flex: 1, borderTop: `4px solid ${gold}`, padding: '16px 8px 4px', borderRadius: '0 0 8px 8px' }}
                  >
                    <h3 style={{ margin: 0, color: green, fontSize: 23, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                      {item.title}
                    </h3>
                    <p style={{ margin: '5px 0 0', fontSize: 17, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{item.body}</p>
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
