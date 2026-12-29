import { ArrowClockwise, CheckCircle, Clock, Play } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../../shared/AnimatedUI'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, EASE, gold, green, hairlineShadow, heroGradient, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero, jumpLinks, mockCall } from './data'

function TypingDots({ dark }: { dark?: boolean }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 0' }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.16, ease: 'easeInOut' }}
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: dark ? green : '#E6DCC4',
            display: 'block',
          }}
        />
      ))}
    </span>
  )
}

export default function PracticeHeroDesktop() {
  const [step, setStep] = useState(1)
  const [choiceIdx, setChoiceIdx] = useState(0)

  const selectedChoice = mockCall.replyChoices[choiceIdx] ?? mockCall.replyChoices[0]

  useEffect(() => {
    if (step >= 4) return
    const delayMs = step === 1 ? 1100 : step === 2 ? 1200 : 1100
    const timer = window.setTimeout(() => {
      setStep((s) => Math.min(4, s + 1))
    }, delayMs)
    return () => window.clearTimeout(timer)
  }, [step])

  const selectReply = (idx: number) => {
    setChoiceIdx(idx)
    setStep(2)
  }

  const replay = () => {
    setChoiceIdx(0)
    setStep(1)
  }

  return (
    <>
      <section style={{ padding: 0 }}>
        <div
          className="zh thz"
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
          <div className="thb frh" style={{ ...wrap, position: 'relative', zIndex: 2, display: 'grid', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              style={{ minWidth: 0 }}
            >
              <p style={{ margin: '0 0 18px' }}>
                <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
              </p>
              <h1
                style={{
                  margin: 0,
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  fontSize: 'clamp(34px, 4.1cqw, 58px)',
                  lineHeight: 1.07,
                  color: '#FFFFFF',
                  textWrap: 'balance',
                }}
              >
                {hero.headlineLead}
                <BlurText delay={0.14} style={{ display: 'block', color: gold }}>
                  {hero.headlineHighlight}
                </BlurText>
              </h1>
              <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
                {hero.intro}
              </p>
              <Button href={hero.cta.href} tone="gold">
                {hero.cta.label}
              </Button>
              <p style={{ margin: '18px 0 0', display: 'flex', gap: 9, alignItems: 'center', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: gold }}>
                <Clock aria-hidden="true" size={20} weight="duotone" style={{ color: gold, flex: 'none' }} />
                <span>{hero.durationNote}</span>
              </p>
            </motion.div>

            <motion.div
              className="pvi"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              style={{
                display: 'grid',
                gap: 11,
                minWidth: 0,
                background: 'rgba(6, 38, 34, 0.42)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 8,
                padding: '18px 18px 16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingBottom: 8, borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: gold, letterSpacing: '0.02em' }}>
                  {mockCall.caption} · Step {step} / 4
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s < 4 ? s + 1 : 1))}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      borderRadius: 999,
                      border: '1px solid rgba(230,194,88,0.34)',
                      background: 'rgba(230,194,88,0.14)',
                      color: gold,
                      fontSize: 12.5,
                      fontWeight: 600,
                      padding: '4px 10px',
                      cursor: 'pointer',
                    }}
                  >
                    <Play aria-hidden="true" size={12} weight="fill" />
                    <span>{step < 4 ? 'Next' : 'Start'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={replay}
                    aria-label="Replay conversation"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      borderRadius: 999,
                      border: '1px solid rgba(255,255,255,0.18)',
                      background: 'rgba(255,255,255,0.06)',
                      color: '#E6DCC4',
                      fontSize: 12.5,
                      fontWeight: 600,
                      padding: '4px 10px',
                      cursor: 'pointer',
                    }}
                  >
                    <ArrowClockwise aria-hidden="true" size={13} weight="bold" />
                    <span>Replay</span>
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {step >= 1 && (
                  <motion.p
                    key="msg-buyer-1"
                    initial={{ opacity: 0, x: -12, y: 6 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    style={{
                      margin: 0,
                      background: '#FFFFFF',
                      borderRadius: '8px 8px 8px 4px',
                      width: 'fit-content',
                      maxWidth: '88%',
                      padding: '11px 16px',
                      fontSize: 16.5,
                      lineHeight: 1.4,
                      fontWeight: 600,
                      color: green,
                      border: '1px solid rgba(10,61,55,0.09)',
                    }}
                  >
                    {mockCall.messages[0].text}
                  </motion.p>
                )}

                {step === 1 && (
                  <motion.div
                    key="typing-agent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      margin: '0 0 0 auto',
                      background: 'rgba(97, 190, 180, 0.26)',
                      borderRadius: '8px 8px 4px 8px',
                      padding: '10px 15px',
                    }}
                  >
                    <TypingDots />
                  </motion.div>
                )}

                {step >= 2 && (
                  <motion.p
                    key={`msg-agent-${selectedChoice.id}`}
                    initial={{ opacity: 0, x: 12, y: 6 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    style={{
                      margin: '0 0 0 auto',
                      background: '#61BEB4',
                      borderRadius: '8px 8px 4px 8px',
                      width: 'fit-content',
                      maxWidth: '88%',
                      padding: '11px 16px',
                      fontSize: 16.5,
                      lineHeight: 1.4,
                      fontWeight: 600,
                      color: green,
                    }}
                  >
                    {selectedChoice.agentText}
                  </motion.p>
                )}

                {step === 2 && (
                  <motion.div
                    key="typing-buyer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      background: 'rgba(255,255,255,0.86)',
                      borderRadius: '8px 8px 8px 4px',
                      width: 'fit-content',
                      padding: '10px 15px',
                    }}
                  >
                    <TypingDots dark />
                  </motion.div>
                )}

                {step >= 3 && (
                  <motion.p
                    key={`msg-buyer-2-${selectedChoice.id}`}
                    initial={{ opacity: 0, x: -12, y: 6 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    style={{
                      margin: 0,
                      background: '#FFFFFF',
                      borderRadius: '8px 8px 8px 4px',
                      width: 'fit-content',
                      maxWidth: '88%',
                      padding: '11px 16px',
                      fontSize: 16.5,
                      lineHeight: 1.4,
                      fontWeight: 600,
                      color: green,
                      border: '1px solid rgba(10,61,55,0.09)',
                    }}
                  >
                    {selectedChoice.buyerReply}
                  </motion.p>
                )}

                {step >= 4 && (
                  <motion.div
                    key={`score-${selectedChoice.id}`}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.32, ease: EASE }}
                    style={{
                      marginTop: 4,
                      background: `linear-gradient(135deg, ${gold} 0%, #F1D47C 100%)`,
                      color: green,
                      borderRadius: 8,
                      padding: '14px 18px',
                      display: 'flex',
                      gap: 18,
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>
                      <strong style={{ display: 'block', fontSize: 18.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight }}>
                        {selectedChoice.feedbackTitle}
                      </strong>
                      <span style={{ display: 'block', marginTop: 2, fontSize: 15.5, lineHeight: 1.4, color: '#3B3410' }}>{selectedChoice.feedbackNote}</span>
                    </span>
                    <span style={{ fontSize: 34, lineHeight: 1.1, fontWeight: 600, letterSpacing: '-0.02em' }}>{selectedChoice.score}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, paddingTop: 4 }}>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: '#B9DDD8' }}>Try response:</span>
                {mockCall.replyChoices.map((choice, idx) => {
                  const active = choiceIdx === idx && step >= 2
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => selectReply(idx)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        borderRadius: 999,
                        border: active ? `1px solid ${gold}` : '1px solid rgba(255,255,255,0.18)',
                        background: active ? 'rgba(230,194,88,0.2)' : 'rgba(255,255,255,0.06)',
                        color: active ? gold : '#FFFFFF',
                        fontSize: 12.5,
                        fontWeight: 600,
                        padding: '5px 11px',
                        cursor: 'pointer',
                      }}
                    >
                      <CheckCircle aria-hidden="true" size={13} weight={active ? 'fill' : 'regular'} />
                      <span>{idx === 0 ? 'Show difference' : 'Ask criteria'}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="tds" style={{ position: 'relative', zIndex: 2 }}>
        <div style={wrap}>
          <nav
            className="pjp tdbx"
            aria-label="On this page"
            style={{ position: 'relative', display: 'grid', background: '#FFFFFF', borderRadius: 8, boxShadow: hairlineShadow }}
          >
            {jumpLinks.map((item) => (
              <SmartLink key={item.href} href={item.href} style={{ display: 'block', padding: '16px 20px 15px', color: green, textDecoration: 'none' }}>
                <strong style={{ display: 'block', fontSize: 19.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight }}>{item.title}</strong>
                <span style={{ fontSize: 15, lineHeight: 1.4, color: darkGold, fontWeight: 600 }}>{item.subtitle}</span>
              </SmartLink>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}
