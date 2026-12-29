import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from '../../../shared/motion'
import { darkGold, EASE, gold, green, h2, lead, sectionStyle, tight, wrap } from '../../../shared/theme'
import { Button } from '../../../shared/ui'
import { challenges, challengesCopy, type ChallengeIconKind, type ChallengesProps } from './data'

export function ChallengeGraphic({ kind, width = 74, height = 56 }: { kind: ChallengeIconKind; width?: number; height?: number }) {
  switch (kind) {
    case 'dots':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} style={{ display: 'block' }}>
          {[12, 30, 48, 66].flatMap((cx) => [
            <circle key={`t-${cx}`} cx={cx} cy="12" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />,
            <circle key={`m-${cx}`} cx={cx} cy="30" r="5.2" fill="none" stroke="#D1A62B" strokeWidth="2.4" />,
            <circle key={`b-${cx}`} cx={cx} cy="48" r="6.2" fill="currentColor" />,
          ])}
        </svg>
      )
    case 'pulse':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} style={{ display: 'block' }}>
          <path d="M6 40h12l7-24 9 32 7-14h6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M50 34h22" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="1 7" />
        </svg>
      )
    case 'bars':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} style={{ display: 'block' }}>
          <path d="M8 6v46h62" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M20 44v-8M34 44v-15M48 44v-22M62 44v-30" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="3 5" />
        </svg>
      )
    case 'stack':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} style={{ display: 'block' }}>
          <rect x="10" y="20" width="36" height="32" rx="3" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M18 14h36v32M26 8h36v32" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M18 31h20M18 40h12" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    case 'split':
      return (
        <svg aria-hidden="true" viewBox="0 0 78 60" width={width} height={height} style={{ display: 'block' }}>
          <circle cx="39" cy="29" r="23" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M39 6v46" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M39 14l-13 9M39 24l-19 13M39 35l-14 11" stroke="#D1A62B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
  }
}

export default function TrainersChallengesDesktop({ active, onActive }: ChallengesProps) {
  const current = challenges[active] ?? challenges[0]
  return (
    <section className="probwrap" style={{ ...sectionStyle, overflow: 'hidden' }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ marginBottom: 26, maxWidth: 820 }}>
            <h2 style={h2}>{challengesCopy.title}</h2>
            <p style={lead}>{challengesCopy.intro}</p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="prob-wide">
            <div style={{ background: '#FFFFFF', borderRadius: 8, boxShadow: '0 14px 34px -22px rgba(6,38,34,0.14)', boxSizing: 'border-box', overflow: 'hidden' }}>
              <div aria-hidden="true" style={{ height: 4, background: 'linear-gradient(90deg, #E6C258 0%, #F1E2B0 60%, #FFFFFF 100%)' }} />
              <div style={{ padding: 'clamp(20px, 2.6cqw, 34px)' }}>
                <h3 style={{ margin: '0 0 18px', fontWeight: 600, letterSpacing: tight, fontSize: 19.5, lineHeight: 1.28, color: '#1D1D1F' }}>
                  {challengesCopy.tapHeading}
                </h3>
                <div role="group" aria-label="Trainer challenges" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 10 }}>
                  {challenges.map((item, i) => {
                    const selected = active === i
                    return (
                      <button
                        key={item.title}
                        type="button"
                        className="prob-tab"
                        aria-pressed={selected}
                        onClick={() => onActive(i)}
                        style={{
                          font: 'inherit',
                          cursor: 'pointer',
                          border: 0,
                          borderRadius: 8,
                          padding: '20px 10px 16px',
                          background: selected ? green : '#F8F5EC',
                          color: selected ? '#FFFFFF' : green,
                          boxShadow: selected ? '0 12px 26px -14px rgba(6,38,34,0.34)' : 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 14,
                          textAlign: 'center',
                        }}
                      >
                        <ChallengeGraphic kind={item.icon} />
                        <span style={{ fontSize: 'clamp(14px, 1.12cqw, 16px)', lineHeight: 1.3, fontWeight: 600 }}>{item.title}</span>
                      </button>
                    )
                  })}
                </div>
                <div
                  aria-live="polite"
                  style={{
                    marginTop: 16,
                    background: '#F4F0E5',
                    borderRadius: 8,
                    padding: 'clamp(22px, 2.6cqw, 34px)',
                    minHeight: 118,
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={current.title}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      style={{
                        margin: 0,
                        color: green,
                        fontWeight: 600,
                        letterSpacing: '-0.02em',
                        fontSize: 'clamp(24px, 2.5cqw, 34px)',
                        lineHeight: 1.12,
                        textWrap: 'balance',
                      }}
                    >
                      {current.quote}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              margin: '22px 0 0',
              background: '#EBF3F0',
              boxShadow: `inset 0 4px 0 ${gold}, 0 14px 32px -20px rgba(6,38,34,0.14)`,
              borderRadius: 8,
              padding: '24px clamp(22px, 3cqw, 40px) 22px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '18px 32px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 'clamp(22px, 2cqw, 28px)', lineHeight: 1.12, textWrap: 'balance' }}>
              {challengesCopy.calloutLead}
              <span style={{ color: darkGold }}>{challengesCopy.calloutHighlight}</span>
            </p>
            <Button href={challengesCopy.calloutHref}>{challengesCopy.calloutAction}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
