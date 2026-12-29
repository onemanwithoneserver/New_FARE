import { ArrowsClockwise, MapPin, PhoneCall, Quotes, Scales, SealCheck, UsersThree } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, EASE, gold, green, grey, tight } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { stages, type LostProps } from './data'
import { LostSection } from './parts'

const stageIcons = [UsersThree, PhoneCall, ArrowsClockwise, MapPin, Scales, SealCheck]
const dot = { width: 18, height: 18, borderRadius: '50%' }

export default function LostCustomerDesktop({ stage, onStage }: LostProps) {
  const active = stages[stage]
  const ActiveIcon = stageIcons[stage] ?? UsersThree

  return (
    <LostSection>
      <Reveal delay={0.04}>
        <div className="zpw" style={{ display: 'grid', marginTop: 'clamp(28px, 2.8cqw, 42px)', alignItems: 'stretch' }}>
          <ul aria-label="Sales stages" style={{ margin: 0, padding: 0, display: 'grid', gap: 4, alignContent: 'start' }}>
            {stages.map(({ name }, i) => {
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
                      font: 'inherit',
                      cursor: 'pointer',
                      border: 0,
                      borderBottom: isSelected ? '1px solid transparent' : '1px solid rgba(10,61,55,0.08)',
                      borderRadius: 8,
                      background: isSelected ? gold : 'transparent',
                      color: green,
                      width: '100%',
                      textAlign: 'left',
                      padding: '13px 16px',
                      fontSize: 'clamp(18.5px, 1.5cqw, 21px)',
                      lineHeight: 1.28,
                      fontWeight: 600,
                      letterSpacing: tight,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      boxShadow: isSelected ? '0 10px 24px -14px rgba(150,110,27,0.42)' : 'none',
                    }}
                  >
                    <StageIcon
                      aria-hidden="true"
                      size={20}
                      weight="duotone"
                      style={{ color: isSelected ? green : darkGold, flex: 'none' }}
                    />
                    <span>{name}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div
            aria-live="polite"
            style={{
              background: '#EBF3F0',
              borderRadius: 8,
              padding: 'clamp(30px, 4cqw, 56px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxSizing: 'border-box',
              boxShadow: '0 16px 36px -22px rgba(6,38,34,0.16)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Quotes
              aria-hidden="true"
              size={64}
              weight="duotone"
              style={{ position: 'absolute', top: 22, right: 28, color: 'rgba(10,61,55,0.08)', pointerEvents: 'none' }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                <IconBadge size={44} radius={8} background="#FFFFFF" color={green} style={{ marginBottom: 20 }}>
                  <ActiveIcon aria-hidden="true" size={22} weight="duotone" />
                </IconBadge>
                <p
                  style={{
                    margin: 0,
                    color: green,
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    fontSize: 'clamp(27px, 3.25cqw, 46px)',
                    lineHeight: 1.1,
                    textWrap: 'balance',
                  }}
                >
                  {active.quote}
                </p>
                <div style={{ marginTop: 34 }}>
                  <span aria-hidden="true" style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                    {Array.from({ length: active.talking }, (_, i) => (
                      <motion.span
                        key={`talking-${i}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, delay: i * 0.02, ease: EASE }}
                        style={{ ...dot, background: green }}
                      />
                    ))}
                    {Array.from({ length: active.lost }, (_, i) => (
                      <motion.span
                        key={`lost-${i}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, delay: (active.talking + i) * 0.02, ease: EASE }}
                        style={{ ...dot, boxSizing: 'border-box', border: `2.5px solid ${gold}`, background: '#FBF3DB' }}
                      />
                    ))}
                  </span>
                  <p style={{ margin: '15px 0 0', fontSize: 18, lineHeight: 1.45, color: grey }}>
                    {active.talking} still talking to you. <span style={{ color: darkGold, fontWeight: 600 }}>{active.lost} lost at this stage.</span>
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
