import { Buildings, DeviceMobileCamera, UsersThree } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { pickRandomSubset } from '../../../../shared/randomSelection'
import { darkGold, EASE, gold, green, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge } from '../../../../shared/ui'
import { heroContent, trainerWallCards, type HireTrainerHeroProps } from './data'

const pillarIcons = [Buildings, DeviceMobileCamera, UsersThree]

const visibleWallIndices = trainerWallCards.reduce<number[]>((acc, card, idx) => {
  if (card.visible) acc.push(idx)
  return acc
}, [])

function scrollToId(hash: string) {
  const id = hash.startsWith('#') ? hash.slice(1) : hash
  const target = document.getElementById(id)
  if (!target) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}

export default function HireTrainerHeroDesktop({ onSelectSkill }: HireTrainerHeroProps) {
  const [lineTargets, setLineTargets] = useState<number[]>([])
  const [selectedSet, setSelectedSet] = useState<Set<number>>(() => new Set())
  const [roundKey, setRoundKey] = useState(0)

  useEffect(() => {
    let revealTimer = 0
    let resetTimer = 0

    const runWave = () => {
      const picks = pickRandomSubset(trainerWallCards.length, 0.5, visibleWallIndices)
      setLineTargets(picks)
      setSelectedSet(new Set())
      setRoundKey((k) => k + 1)

      revealTimer = window.setTimeout(() => {
        setSelectedSet(new Set(picks))
      }, 400)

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
    <section style={{ padding: 0 }}>
      <div
        className="zh"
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
        <div
          aria-hidden="true"
          className="zw"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '50%',
            maskImage: 'linear-gradient(90deg, transparent, #000 34%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 34%)',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 900 900"
            preserveAspectRatio="xMidYMid slice"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          >
            <g transform="rotate(-8 450 450) translate(-50 0)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {lineTargets.map((idx, orderIdx) => {
                const card = trainerWallCards[idx]
                if (!card) return null
                return (
                  <motion.path
                    key={`tr-line-${roundKey}-${idx}`}
                    d={`M 0 ${card.y + 67} L ${card.x} ${card.y + 67}`}
                    stroke="#E6C258"
                    strokeWidth="2.2"
                    initial={{ pathLength: 0, opacity: 0.35 }}
                    animate={{ pathLength: 1, opacity: 0.9 }}
                    transition={{ duration: 0.36, delay: orderIdx * 0.02, ease: 'easeOut' }}
                  />
                )
              })}

              {trainerWallCards.map((card, idx) => {
                const isSelected = selectedSet.has(idx)
                const strokeColor = isSelected ? '#E6C258' : '#8FC7BE'
                const strokeOpacity = isSelected ? 1 : card.baseOpacity
                return (
                  <g
                    key={`${card.x}-${card.y}`}
                    transform={`translate(${card.x} ${card.y})`}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 2 : 1.6}
                    opacity={strokeOpacity}
                  >
                    <rect
                      width="178"
                      height="134"
                      rx="8"
                      fill={isSelected ? 'rgba(230,194,88,0.14)' : 'rgba(255,255,255,0.05)'}
                    />
                    <circle cx="34" cy="44" r="12" />
                    <path d="M14 88c2-17 9-24 20-24s18 7 20 24M50 74l16-14" />
                    <rect x="68" y="18" width="92" height="58" rx="4" />
                    <circle cx="78" cy="98" r="7" />
                    <path d="M66 121c1-9 5-13 12-13s11 4 12 13" />
                    <circle cx="112" cy="98" r="7" />
                    <path d="M100 121c1-9 5-13 12-13s11 4 12 13" />
                    <circle cx="146" cy="98" r="7" />
                    <path d="M134 121c1-9 5-13 12-13s11 4 12 13" />
                    {card.variant === 1 && <path d="M96 46l18-15 18 15M101 43v21h26V43M108 53l5 5 9-10" />}
                    {card.variant === 2 && <path d="M106 34v26l22-13z" />}
                    {card.variant === 3 && <path d="M84 64V54M100 64V46M116 64V38M132 64V30" />}
                    {isSelected && (
                      <motion.g
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        style={{ transformOrigin: '171px 8px' }}
                      >
                        <circle cx="171" cy="8" r="14" fill="#E6C258" stroke="none" />
                        <path d="M164.5 8.5l4.5 4.5 8.5-9" fill="none" stroke="#0B3B36" strokeWidth="3" />
                      </motion.g>
                    )}
                  </g>
                )
              })}
            </g>
          </svg>
        </div>

        <div style={{ ...wrap, position: 'relative', zIndex: 2 }}>
          <motion.div
            className="zhi"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ position: 'relative', zIndex: 2 }}
          >
            <p style={{ margin: '0 0 18px' }}>
              <AnimatedShinyPill>{heroContent.eyebrow}</AnimatedShinyPill>
            </p>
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
              <span style={{ display: 'block' }}>{heroContent.introLine1}</span>
              <span>{heroContent.introLine2}</span>
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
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

      <div style={{ ...wrap, position: 'relative', zIndex: 3, padding: '0 clamp(20px, 3.4cqw, 48px)' }}>
        <div className="zhf" style={{ position: 'relative' }}>
          <div style={{ position: 'relative', background: '#FFFFFF', borderRadius: 8, border: '1px solid rgba(10,61,55,0.1)', boxShadow: hairlineShadow }}>
            <ul className="zau" style={{ margin: 0, display: 'grid' }}>
              {heroContent.skillPillars.map((pillar, idx) => {
                const PillarIcon = pillarIcons[idx] ?? Buildings
                return (
                  <li key={pillar.skillCode} style={{ listStyle: 'none', display: 'grid' }}>
                    <SpotlightCard spotlightColor="rgba(230,194,88,0.14)" style={{ borderRadius: 8, display: 'flex' }}>
                      <a
                        className="zal tsl"
                        href={pillar.href}
                        onClick={(e) => {
                          e.preventDefault()
                          onSelectSkill?.(pillar.skillCode)
                          scrollToId(pillar.href)
                        }}
                        style={{
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 14,
                          textDecoration: 'none',
                          color: green,
                          borderTop: `4px solid ${gold}`,
                          padding: '16px 8px 6px',
                        }}
                      >
                        <IconBadge size={42} radius={8} background="#FBF3DB" color={darkGold}>
                          <PillarIcon size={22} weight="duotone" />
                        </IconBadge>
                        <span
                          style={{
                            flex: 1,
                            fontSize: 'clamp(21px, 1.85cqw, 26px)',
                            lineHeight: 1.2,
                            fontWeight: 600,
                            letterSpacing: tight,
                            textWrap: 'balance',
                          }}
                        >
                          {pillar.label}
                        </span>
                        <ArrowIcon size={20} />
                      </a>
                    </SpotlightCard>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
