import { FileCheck2, MapPin, PhoneCall, Quote, RefreshCw, Scale, Users } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, EASE, gold, green, grey, line, ring, tight } from '../../../../shared/theme'
import { stages, type LostProps } from './data'
import { LostSection } from './parts'

const stageIcons = [Users, PhoneCall, RefreshCw, MapPin, Scale, FileCheck2]
const dot = { width: 18, height: 18, borderRadius: '50%' }

export default function LostCustomerDesktop({ stage, onStage }: LostProps) {
  const active = stages[stage]
  const ActiveIcon = stageIcons[stage] ?? Users

  return (
    <LostSection>
      <Reveal delay={0.04}>
        <div className="zpw" style={{ display: 'grid', marginTop: 'clamp(28px, 2.8cqw, 42px)', alignItems: 'stretch' }}>
          <ul aria-label="Sales stages" style={{ margin: 0, padding: 0, borderBottom: line(0.18) }}>
            {stages.map(({ name }, i) => {
              const StageIcon = stageIcons[i] ?? Users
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
                      borderTop: line(0.18),
                      borderRadius: isSelected ? 10 : 0,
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
                    }}
                  >
                    <StageIcon
                      aria-hidden="true"
                      size={18}
                      strokeWidth={isSelected ? 2.2 : 1.85}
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
              background: '#F0F5F2',
              borderRadius: 18,
              padding: 'clamp(30px, 4cqw, 56px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxSizing: 'border-box',
              boxShadow: ring(0.1),
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Quote
              aria-hidden="true"
              size={56}
              strokeWidth={1.3}
              style={{ position: 'absolute', top: 24, right: 28, color: 'rgba(11,59,54,0.08)', pointerEvents: 'none' }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 42, height: 42, borderRadius: 12, background: '#FFFFFF', color: green, boxShadow: ring(0.09), marginBottom: 20 }}>
                  <ActiveIcon aria-hidden="true" size={20} strokeWidth={1.9} />
                </div>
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
                        style={{ ...dot, boxSizing: 'border-box', border: `3px solid ${gold}`, background: '#FAF3DD' }}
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
