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
          <path d="M10 50h58" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
          <rect x="16" y="34" width="9" height="16" rx="2" fill="currentColor" fillOpacity="0.28" />
          <rect x="30" y="25" width="9" height="25" rx="2" fill="currentColor" fillOpacity="0.52" />
          <rect x="44" y="16" width="9" height="34" rx="2" fill="currentColor" fillOpacity="0.82" />
          <rect x="58" y="8" width="9" height="42" rx="2" fill="#E6C258" />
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
          <path d="M37 31V9A22 22 0 1 0 59 31H37Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M41 27V7A20 20 0 0 1 61 27H41Z" fill="#E6C258" stroke="#966E1B" strokeWidth="2" strokeLinejoin="round" />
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
            <div style={{ background: '#FFFFFF', borderRadius: 8, boxSizing: 'border-box', overflow: 'hidden' }}>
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
                          position: 'relative',
                          overflow: 'hidden',
                          font: 'inherit',
                          cursor: 'pointer',
                          border: 0,
                          borderRadius: 8,
                          padding: '20px 10px 16px',
                          background: '#F8F5EC',
                          color: selected ? '#FFFFFF' : green,
                          boxShadow: selected ? '0 12px 26px -14px rgba(6,38,34,0.34)' : 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 14,
                          textAlign: 'center',
                        }}
                      >
                        {selected && (
                          <motion.span
                            layoutId="trainer-challenge-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              borderRadius: 8,
                              background: green,
                              zIndex: 0,
                            }}
                          />
                        )}
                        <span style={{ position: 'relative', zIndex: 1 }}>
                          <ChallengeGraphic kind={item.icon} />
                        </span>
                        <span style={{ position: 'relative', zIndex: 1, fontSize: 'clamp(14px, 1.12cqw, 16px)', lineHeight: 1.3, fontWeight: 600 }}>{item.title}</span>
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
                      initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -6, filter: 'blur(2px)' }}
                      transition={{ duration: 0.24, ease: EASE }}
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
              borderTop: `3px solid ${gold}`,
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
