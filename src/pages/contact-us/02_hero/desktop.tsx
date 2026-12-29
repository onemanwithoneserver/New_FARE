import { PhoneCall, WhatsappLogo, X } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../shared/HeroScene3D'
import { SelectField } from '../../../shared/SelectField'
import { EASE, gold, green, grey, heroGradient, tight, wrap } from '../../../shared/theme'
import { formCopy, hero, intents, type ContactHeroProps } from './data'

const inputStyle: CSSProperties = {
  boxSizing: 'border-box',
  width: '100%',
  fontFamily: 'inherit',
  fontSize: 16.5,
  lineHeight: 1.4,
  color: green,
  background: '#FFFFFF',
  border: '1px solid rgba(10,61,55,0.14)',
  borderRadius: 8,
  padding: '12px 14px',
  minHeight: 48,
}

const intentOptions = intents.map((opt) => ({ value: opt, label: opt }))

export default function ContactHeroDesktop({ name, onName, intent, onIntent, message, onMessage }: ContactHeroProps) {
  const lines = ['Hi FARE.']
  if (name.trim()) lines.push(`Name: ${name.trim()}`)
  lines.push(`I want to: ${intent}.`)
  if (message.trim()) lines.push(message.trim())
  const waHref = `https://wa.me/${formCopy.whatsappPhone}?text=${encodeURIComponent(lines.join('\n'))}`

  return (
    <section style={{ padding: 0 }}>
      <div
        className="zh czh"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: heroGradient,
          position: 'relative',
          overflow: 'visible',
          color: '#FFFFFF',
          borderRadius: 0,
        }}
      >
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <DotPattern opacity={0.42} gap={26} color="rgba(230,194,88,0.19)" />
          <HeroScene3D variant="compass" opacity={0.46} />
        </div>
        <div style={wrap}>
          <div className="cth" style={{ position: 'relative', zIndex: 2, display: 'grid', alignItems: 'center' }}>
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
                <BlurText delay={0.14} style={{ color: gold }}>
                  {hero.headlineHighlight}
                </BlurText>
              </h1>
              <p style={{ margin: '22px 0 28px', maxWidth: 470, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
                {hero.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={hero.callCta.href}
                  className="btn btn-ghost"
                  style={{
                    display: 'inline-block',
                    textDecoration: 'none',
                    boxSizing: 'border-box',
                    borderRadius: 8,
                    fontSize: 16.5,
                    lineHeight: '24px',
                    fontWeight: 600,
                    textAlign: 'center',
                    padding: '13px 24px',
                    background: 'rgba(255,255,255,0.09)',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255,255,255,0.22)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                    <PhoneCall aria-hidden="true" size={18} weight="duotone" style={{ color: gold }} />
                    <span>{hero.callCta.label}</span>
                  </span>
                </a>
              </div>
            </motion.div>

            <motion.form
              className="cfm"
              onSubmit={(e) => e.preventDefault()}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.08, ease: EASE }}
              style={{
                position: 'relative',
                margin: 0,
                background: '#FBF9F4',
                color: green,
                borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.22)',
                display: 'grid',
                gap: 16,
              }}
            >
              <h3 style={{ margin: 0, color: green, fontSize: 'clamp(23px, 1.9cqw, 27px)', lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                {formCopy.title}
              </h3>

              <label htmlFor="c_n" style={{ display: 'block' }}>
                <span style={{ display: 'block', margin: '0 0 6px', fontSize: 15.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                  {formCopy.nameLabel}
                </span>
                <span style={{ position: 'relative', display: 'block' }}>
                  <input
                    id="c_n"
                    className="cin fare-field"
                    autoComplete="name"
                    type="text"
                    value={name}
                    onChange={(e) => onName(e.target.value)}
                    style={{ ...inputStyle, paddingRight: name ? 38 : 14 }}
                  />
                  {name && (
                    <button
                      type="button"
                      aria-label="Clear name"
                      onClick={() => onName('')}
                      className="fare-clear-btn"
                      style={{
                        position: 'absolute',
                        right: 10,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        border: 0,
                        background: '#F4F0E5',
                        color: green,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <X size={13} weight="bold" />
                    </button>
                  )}
                </span>
              </label>

              <div style={{ display: 'block' }}>
                <label htmlFor="c_w" style={{ display: 'block', margin: '0 0 6px', fontSize: 15.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                  {formCopy.intentLabel}
                </label>
                <SelectField id="c_w" value={intent} options={intentOptions} onChange={onIntent} variant="field" ariaLabel={formCopy.intentLabel} />
              </div>

              <label htmlFor="c_m" style={{ display: 'block' }}>
                <span style={{ display: 'block', margin: '0 0 6px', fontSize: 15.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                  {formCopy.messageLabel}
                </span>
                <textarea
                  id="c_m"
                  className="cin fare-field"
                  rows={3}
                  placeholder={formCopy.messagePlaceholder}
                  value={message}
                  onChange={(e) => onMessage(e.target.value)}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </label>

              <a
                href={waHref}
                target="_blank"
                rel="noopener"
                className="cwa-btn fare-shimmer-btn"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  borderRadius: 8,
                  background: `linear-gradient(135deg, ${gold} 0%, #F1D47C 100%)`,
                  color: green,
                  fontSize: 17,
                  lineHeight: '24px',
                  fontWeight: 600,
                  padding: '13px 24px',
                }}
              >
                <WhatsappLogo aria-hidden="true" size={21} weight="duotone" style={{ flex: 'none' }} />
                <span>{formCopy.submitLabel}</span>
              </a>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5, color: grey }}>{formCopy.helper}</p>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  )
}
