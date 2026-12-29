import { ArrowsClockwise, MapPin, PhoneCall, Quotes, Scales, SealCheck, User, UsersThree } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { DotPattern } from '../../../../shared/AnimatedUI'
import { EASE, gold, green, heroGradient, tight } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { stages, type LostProps } from './data'
import { LostSection } from './parts'

const stageIcons = [UsersThree, PhoneCall, ArrowsClockwise, MapPin, Scales, SealCheck]

export default function LostCustomerMobile({ stage, onStage }: LostProps) {
  const active = stages[stage]
  const ActiveIcon = stageIcons[stage] ?? UsersThree
  const totalBuyers = active.talking + active.lost
  const talkingPct = totalBuyers > 0 ? Math.round((active.talking / totalBuyers) * 100) : 0

  return (
    <LostSection>
      <div className="zps" style={{ marginTop: 22 }}>
        <div role="group" aria-label="Sales stages" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {stages.map(({ name }, i) => {
            const activeTab = stage === i
            return (
              <button
                key={name}
                type="button"
                aria-pressed={activeTab}
                onClick={() => onStage(i)}
                style={{
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  borderRadius: 999,
                  border: activeTab ? `1px solid ${gold}` : '1px solid rgba(10,61,55,0.12)',
                  background: activeTab ? gold : '#FAF6EC',
                  color: green,
                  padding: '8px 13px',
                  fontSize: 14.5,
                  lineHeight: 1.25,
                  fontWeight: 600,
                }}
              >
                {name}
              </button>
            )
          })}
        </div>

        <div
          aria-live="polite"
          style={{
            marginTop: 14,
            position: 'relative',
            overflow: 'hidden',
            background: heroGradient,
            borderTop: `3px solid ${gold}`,
            borderRadius: 8,
            padding: '20px 18px',
          }}
        >
          <DotPattern opacity={0.3} />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE }}
              style={{ position: 'relative', zIndex: 1 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 14 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: gold, fontSize: 14.5, fontWeight: 600 }}>
                  <IconBadge size={32} radius={8} background="rgba(255,255,255,0.12)" borderColor="rgba(230,194,88,0.34)" color={gold}>
                    <ActiveIcon size={16} weight="duotone" />
                  </IconBadge>
                  <span>{active.name}</span>
                </span>
                <Quotes size={26} weight="duotone" style={{ color: 'rgba(230,194,88,0.4)' }} />
              </div>

              <p style={{ margin: 0, fontSize: 22, lineHeight: 1.24, fontWeight: 600, letterSpacing: tight, color: '#FFFFFF' }}>
                {active.quote}
              </p>

              <div style={{ marginTop: 18 }}>
                <span aria-hidden="true" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {Array.from({ length: active.talking }, (_, idx) => (
                    <span
                      key={`m-talk-${idx}`}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: '#1F7A70',
                        border: '1px solid #6EC5BC',
                        color: '#FFFFFF',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <User size={12} weight="fill" />
                    </span>
                  ))}
                  {Array.from({ length: active.lost }, (_, idx) => (
                    <span
                      key={`m-lost-${idx}`}
                      style={{
                        width: 24,
                        height: 24,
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
                      <User size={12} weight="duotone" />
                    </span>
                  ))}
                </span>

                <div aria-hidden="true" style={{ marginTop: 12, height: 5, borderRadius: 999, background: 'rgba(230,194,88,0.28)', overflow: 'hidden' }}>
                  <div style={{ width: `${talkingPct}%`, height: '100%', borderRadius: 999, background: '#5BB7AD' }} />
                </div>

                <p style={{ margin: '10px 0 0', fontSize: 15, lineHeight: 1.4, color: '#E6DCC4' }}>
                  {active.talking} still talking to you. <span style={{ color: gold, fontWeight: 600 }}>{active.lost} lost at this stage.</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </LostSection>
  )
}
