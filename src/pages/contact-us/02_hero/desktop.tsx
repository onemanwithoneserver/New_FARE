import { PhoneCall, WhatsappLogo, X } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { AnimatedShinyPill, BlurText, DotPattern } from '../../../shared/AnimatedUI'
import { SelectField } from '../../../shared/SelectField'
import { EASE } from '../../../shared/theme'
import { formCopy, hero, intents, type ContactHeroProps } from './data'


const intentOptions = intents.map((opt) => ({ value: opt, label: opt }))

export default function ContactHeroDesktop({ name, onName, intent, onIntent, message, onMessage }: ContactHeroProps) {
  const lines = ['Hi FARE.']
  if (name.trim()) lines.push(`Name: ${name.trim()}`)
  lines.push(`I want to: ${intent}.`)
  if (message.trim()) lines.push(message.trim())
  const waHref = `https://wa.me/${formCopy.whatsappPhone}?text=${encodeURIComponent(lines.join('\n'))}`

  return (
    <section className="p-0">
      <div
        className="zh czh w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-visible text-[#FFFFFF] rounded-none"
      >
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <DotPattern opacity={0.42} gap={28} color="rgba(91,183,173,0.18)" />
        </div>
        <div className="max-w-[1296px] my-0 mx-auto box-border">
          <div className="cth relative z-[2] grid items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="min-w-0"
            >
              <p className="mt-0 mx-0 mb-[18px]">
                <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
              </p>
              <h1
                className="m-0 font-semibold tracking-[-0.02em] text-[clamp(34px,4.1cqw,58px)] leading-[1.07] text-[#FFFFFF] text-balance"
              >
                {hero.headlineLead}
                <BlurText delay={0.14} className="text-[#E6C258]">
                  {hero.headlineHighlight}
                </BlurText>
              </h1>
              <p className="mt-[22px] mx-0 mb-[28px] max-w-[470px] text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty">
                {hero.intro}
              </p>
              <div className="flex flex-wrap gap-[12px]">
                <a
                  href={hero.callCta.href}
                  className="btn btn-ghost inline-block no-underline box-border rounded-[8px] text-[16.5px] leading-[24px] font-semibold text-center py-[13px] px-[24px] bg-[rgba(255,255,255,0.09)] text-[#FFFFFF] [border:1px_solid_rgba(255,255,255,0.22)]"
                >
                  <span className="inline-flex items-center justify-center gap-[9px]">
                    <PhoneCall aria-hidden="true" size={18} weight="duotone" className="text-[#E6C258]" />
                    <span>{hero.callCta.label}</span>
                  </span>
                </a>
              </div>
            </motion.div>

            <motion.form
              className="cfm relative m-0 bg-[#FBF9F4] text-[#0A3D37] rounded-[8px] [border:1px_solid_rgba(255,255,255,0.22)] grid gap-[16px]"
              onSubmit={(e) => e.preventDefault()}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.08, ease: EASE }}
            >
              <h3 className="m-0 text-[#0A3D37] text-[clamp(23px,1.9cqw,27px)] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                {formCopy.title}
              </h3>

              <label htmlFor="c_n" className="block">
                <span className="block mt-0 mx-0 mb-[6px] text-[15.5px] leading-[1.4] font-semibold text-[#0A3D37]">
                  {formCopy.nameLabel}
                </span>
                <span className="relative block">
                  <input
                    id="c_n"
                    className={`cin fare-field box-border w-full [font-family:inherit] text-[16.5px] leading-[1.4] text-[#0A3D37] bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.14)] rounded-[8px] py-[12px] px-[14px] min-h-[48px] ${(name) ? "pr-[38px]" : "pr-[14px]"}`}
                    autoComplete="name"
                    type="text"
                    value={name}
                    onChange={(e) => onName(e.target.value)}
                  />
                  {name && (
                    <button
                      type="button"
                      aria-label="Clear name"
                      onClick={() => onName('')}
                      className="fare-clear-btn absolute right-[10px] top-[50%] [transform:translateY(-50%)] w-[24px] h-[24px] rounded-full border-0 bg-[#F4F0E5] text-[#0A3D37] inline-flex items-center justify-center cursor-pointer"
                    >
                      <X size={13} weight="bold" />
                    </button>
                  )}
                </span>
              </label>

              <div className="block">
                <label htmlFor="c_w" className="block mt-0 mx-0 mb-[6px] text-[15.5px] leading-[1.4] font-semibold text-[#0A3D37]">
                  {formCopy.intentLabel}
                </label>
                <SelectField id="c_w" value={intent} options={intentOptions} onChange={onIntent} variant="field" ariaLabel={formCopy.intentLabel} />
              </div>

              <label htmlFor="c_m" className="block">
                <span className="block mt-0 mx-0 mb-[6px] text-[15.5px] leading-[1.4] font-semibold text-[#0A3D37]">
                  {formCopy.messageLabel}
                </span>
                <textarea
                  id="c_m"
                  className="cin fare-field box-border w-full [font-family:inherit] text-[16.5px] leading-[1.4] text-[#0A3D37] bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.14)] rounded-[8px] py-[12px] px-[14px] min-h-[48px] resize-y"
                  rows={3}
                  placeholder={formCopy.messagePlaceholder}
                  value={message}
                  onChange={(e) => onMessage(e.target.value)}
                />
              </label>

              <a
                href={waHref}
                target="_blank"
                rel="noopener"
                className="cwa-btn fare-shimmer-btn relative overflow-hidden flex gap-[10px] items-center justify-center no-underline rounded-[8px] [background:linear-gradient(135deg,#E6C258_0%,#F1D47C_100%)] text-[#0A3D37] text-[17px] leading-[24px] font-semibold py-[13px] px-[24px]"
              >
                <WhatsappLogo aria-hidden="true" size={21} weight="duotone" className="flex-none" />
                <span>{formCopy.submitLabel}</span>
              </a>
              <p className="m-0 text-[14.5px] leading-[1.5] text-[#3F484A]">{formCopy.helper}</p>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  )
}
