import { ArrowsClockwise, CaretLeft, CaretRight, MapPin, PhoneCall, Quotes, Scales, SealCheck, User, UsersThree } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { DotPattern } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { darkGold, EASE, gold, green, heroGradient, tight } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { stages, type LostProps } from './data'
import { LostSection } from './parts'

const stageIcons = [UsersThree, PhoneCall, ArrowsClockwise, MapPin, Scales, SealCheck]

export default function LostCustomerDesktop({ stage, onStage }: LostProps) {
  const active = stages[stage]
  const ActiveIcon = stageIcons[stage] ?? UsersThree
  const totalBuyers = active.talking + active.lost
  const talkingPct = totalBuyers > 0 ? Math.round((active.talking / totalBuyers) * 100) : 0

  return (
    <LostSection>
      <Reveal delay={0.04}>
        <div className="zpw" style={{ display: 'grid', marginTop: 'clamp(28px, 2.8cqw, 42px)', alignItems: 'stretch' }}>
          <ul
            aria-label="Sales stages"
            style={{
              margin: 0,
              padding: 0,
              borderBottom: '1px solid rgba(10,61,55,0.14)',
              alignSelf: 'start',
            }}
          >
            {stages.map(({ name, talking, lost }, i) => {
              const StageIcon = stageIcons[i] ?? UsersThree
              const isSelected = stage === i
              return (
                <li key={name} style={{ listStyle: 'none' }}>
                  <button
                    type="button"
                    className="zt"
                    onClick={() => onStage(i)}
                    aria-pressed={isSelected}
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      font: 'inherit',
                      cursor: 'pointer',
                      border: 0,
                      borderTop: '1px solid rgba(10,61,55,0.14)',
                      borderRadius: isSelected ? 4 : 0,
                      background: 'transparent',
                      color: green,
                      width: '100%',
                      textAlign: 'left',
                      padding: '14px 14px',
                      fontSize: 'clamp(17px, 1.32cqw, 19px)',
                      lineHeight: 1.26,
                      fontWeight: 600,
                      letterSpacing: tight,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="re-lost-stage-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 4,
                          background: `linear-gradient(135deg, ${gold} 0%, #F1D378 100%)`,
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          fontVariantNumeric: 'tabular-nums',
                          color: isSelected ? green : darkGold,
                          opacity: isSelected ? 0.85 : 0.72,
                        }}
                      >
                        0{i + 1}
                      </span>
                      <StageIcon
                        aria-hidden="true"
                        size={19}
                        weight="duotone"
                        style={{ color: isSelected ? green : darkGold, flex: 'none' }}
                      />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 12.5,
                        fontWeight: 700,
                        fontVariantNumeric: 'tabular-nums',
                        flex: 'none',
                        color: isSelected ? green : darkGold,
                      }}
                    >
                      <span>{talking}</span>
                      <span style={{ opacity: 0.45 }}>/</span>
                      <span>-{lost}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div
            aria-live="polite"
            style={{
              background: heroGradient,
              border: '1px solid rgba(10,61,55,0.18)',
              borderTop: `3px solid ${gold}`,
              borderRadius: 8,
              padding: 'clamp(28px, 3.6cqw, 46px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 28,
              boxSizing: 'border-box',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <DotPattern opacity={0.34} />

            <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <IconBadge
                  size={40}
                  radius={8}
                  background="rgba(255,255,255,0.12)"
                  borderColor="rgba(230,194,88,0.34)"
                  color={gold}
                >
                  <ActiveIcon aria-hidden="true" size={20} weight="duotone" />
                </IconBadge>
                <span
                  style={{
                    color: gold,
                    fontSize: 15.5,
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                  }}
                >
                  {active.name}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  aria-label="Previous stage"
                  disabled={stage === 0}
                  onClick={() => onStage(Math.max(0, stage - 1))}
                  className="lost-nav-btn"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: stage === 0 ? 'default' : 'pointer',
                    opacity: stage === 0 ? 0.35 : 1,
                    padding: 0,
                  }}
                >
                  <CaretLeft size={16} weight="bold" />
                </button>
                <button
                  type="button"
                  aria-label="Next stage"
                  disabled={stage === stages.length - 1}
                  onClick={() => onStage(Math.min(stages.length - 1, stage + 1))}
                  className="lost-nav-btn"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: stage === stages.length - 1 ? 'default' : 'pointer',
                    opacity: stage === stages.length - 1 ? 0.35 : 1,
                    padding: 0,
                  }}
                >
                  <CaretRight size={16} weight="bold" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 10, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(2px)' }}
                transition={{ duration: 0.26, ease: EASE }}
                style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 28 }}
              >
                <div style={{ position: 'relative', paddingLeft: 18, borderLeft: `3px solid ${gold}` }}>
                  <Quotes
                    aria-hidden="true"
                    size={48}
                    weight="duotone"
                    style={{ position: 'absolute', top: -6, right: 0, color: 'rgba(230,194,88,0.16)', pointerEvents: 'none' }}
                  />
                  <p
                    style={{
                      margin: 0,
                      paddingRight: 42,
                      color: '#FFFFFF',
                      fontWeight: 600,
                      letterSpacing: '-0.02em',
                      fontSize: 'clamp(26px, 3cqw, 42px)',
                      lineHeight: 1.13,
                      textWrap: 'balance',
                    }}
                  >
                    {active.quote}
                  </p>
                </div>

                <div>
                  <span aria-hidden="true" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {Array.from({ length: active.talking }, (_, i) => (
                      <motion.span
                        key={`talking-${i}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, delay: i * 0.025, ease: EASE }}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '50%',
                          background: '#1F7A70',
                          border: '1px solid #6EC5BC',
                          color: '#FFFFFF',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <User size={15} weight="fill" />
                      </motion.span>
                    ))}
                    {Array.from({ length: active.lost }, (_, i) => (
                      <motion.span
                        key={`lost-${i}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, delay: (active.talking + i) * 0.025, ease: EASE }}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '50%',
                          boxSizing: 'border-box',
                          background: 'rgba(230,194,88,0.16)',
                          border: `1.5px dashed ${gold}`,
                          color: gold,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <User size={15} weight="duotone" />
                      </motion.span>
                    ))}
                  </span>

                  <div
                    aria-hidden="true"
                    style={{
                      marginTop: 14,
                      height: 6,
                      borderRadius: 999,
                      background: 'rgba(230,194,88,0.28)',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${talkingPct}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                      style={{
                        height: '100%',
                        borderRadius: 999,
                        background: '#5BB7AD',
                      }}
                    />
                  </div>

                  <p style={{ margin: '12px 0 0', fontSize: 17.5, lineHeight: 1.45, color: '#E6DCC4' }}>
                    {active.talking} still talking to you. <span style={{ color: gold, fontWeight: 600 }}>{active.lost} lost at this stage.</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </LostSection>
  )
}
