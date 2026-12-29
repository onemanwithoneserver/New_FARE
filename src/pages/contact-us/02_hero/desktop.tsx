import { MessageCircle, Phone } from 'lucide-react'
import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { EASE, gold, green, grey, hairlineShadow, ring, tight, wrap } from '../../../shared/theme'
import { formCopy, hero, intents, type ContactHeroProps } from './data'

const inputStyle: CSSProperties = {
  boxSizing: 'border-box',
  width: '100%',
  fontFamily: 'inherit',
  fontSize: 17.5,
  lineHeight: 1.4,
  color: green,
  background: '#F6F2E9',
  border: 0,
  borderRadius: 11,
  padding: '12px 14px',
  minHeight: 50,
  boxShadow: ring(0.08),
}

export default function ContactHeroDesktop({ name, onName, intent, onIntent, message, onMessage }: ContactHeroProps) {
  const lines = ['Hi FARE.']
  if (name.trim()) lines.push(`Name: ${name.trim()}`)
  lines.push(`I want to: ${intent}.`)
  if (message.trim()) lines.push(message.trim())
  const waHref = `https://wa.me/${formCopy.whatsappPhone}?text=${encodeURIComponent(lines.join('\n'))}`

  return (
    <section style={{ padding: '18px clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <div
          className="zh czh"
          style={{
            background: `linear-gradient(135deg, #08302C 0%, ${green} 56%, #0F4741 100%)`,
            position: 'relative',
            color: '#FFFFFF',
            borderRadius: 20,
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          }}
        >
          <div className="cth" style={{ display: 'grid', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              style={{ minWidth: 0 }}
            >
              <p
                style={{
                  margin: '0 0 18px',
                  color: gold,
                  fontSize: 17,
                  lineHeight: 1.35,
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 9,
                }}
              >
                <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: gold, flex: 'none' }} />
                <span>{hero.eyebrow}</span>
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
                <span style={{ color: gold }}>{hero.headlineHighlight}</span>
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
                    borderRadius: 11,
                    fontSize: 16.5,
                    lineHeight: '24px',
                    fontWeight: 600,
                    textAlign: 'center',
                    padding: '13px 24px',
                    background: 'rgba(255,255,255,0.09)',
                    color: '#FFFFFF',
                    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.28)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                    <Phone aria-hidden="true" size={17} strokeWidth={2} style={{ color: gold }} />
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
                margin: 0,
                background: '#FFFFFF',
                color: green,
                borderRadius: 18,
                display: 'grid',
                gap: 16,
                boxShadow: `${ring(0.1)}, ${hairlineShadow}`,
              }}
            >
              <h3 style={{ margin: 0, color: green, fontSize: 'clamp(23px, 1.9cqw, 27px)', lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                {formCopy.title}
              </h3>

              <label htmlFor="c_n" style={{ display: 'block' }}>
                <span style={{ display: 'block', margin: '0 0 6px', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                  {formCopy.nameLabel}
                </span>
                <input id="c_n" className="cin" autoComplete="name" type="text" value={name} onChange={(e) => onName(e.target.value)} style={inputStyle} />
              </label>

              <label htmlFor="c_w" style={{ display: 'block' }}>
                <span style={{ display: 'block', margin: '0 0 6px', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                  {formCopy.intentLabel}
                </span>
                <select id="c_w" className="cin cse" value={intent} onChange={(e) => onIntent(e.target.value)} style={inputStyle}>
                  {intents.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label htmlFor="c_m" style={{ display: 'block' }}>
                <span style={{ display: 'block', margin: '0 0 6px', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                  {formCopy.messageLabel}
                </span>
                <textarea
                  id="c_m"
                  className="cin"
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
                className="cwa-btn"
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  borderRadius: 11,
                  background: gold,
                  color: green,
                  fontSize: 17,
                  lineHeight: '24px',
                  fontWeight: 600,
                  padding: '13px 24px',
                }}
              >
                <MessageCircle aria-hidden="true" size={19} strokeWidth={2} style={{ flex: 'none' }} />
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
