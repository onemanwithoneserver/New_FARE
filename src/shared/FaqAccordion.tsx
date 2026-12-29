import { CaretDown, ChatCircleDots } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState, type ReactNode } from 'react'
import { Reveal } from './motion'
import { darkGold, EASE, gold, green, greenDeep, sectionStyle, tight, wrap } from './theme'

export interface FaqEntry {
  question: string
  answer: string
}

function FaqQuestionsIllustration({
  leftLabel = 'Your Team',
  topSub = 'Clear hiring rules',
  pills = ['Verified IDs', 'Zero Fake Claims', 'Direct Hiring'],
}: {
  leftLabel?: string
  topSub?: string
  pills?: [string, string, string]
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        marginTop: 22,
        borderRadius: 8,
        overflow: 'hidden',
        background: '#07352F',
        border: '1px solid rgba(10,61,55,0.14)',
        boxShadow: '0 16px 34px -22px rgba(6,38,34,0.34)',
      }}
    >
      <svg viewBox="0 0 420 284" style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="faq-ill-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0C4A42" />
            <stop offset="100%" stopColor="#05231F" />
          </linearGradient>
          <radialGradient id="faq-stage-glow" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="rgba(230,194,88,0.14)" />
            <stop offset="100%" stopColor="rgba(230,194,88,0)" />
          </radialGradient>
        </defs>
        <rect width="420" height="284" fill="url(#faq-ill-bg)" />
        <circle cx="210" cy="126" r="132" fill="url(#faq-stage-glow)" />

        <motion.circle
          cx="210"
          cy="112"
          r="64"
          fill="none"
          stroke="rgba(230,194,88,0.16)"
          strokeWidth="1.2"
          strokeDasharray="5 6"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '210px 112px' }}
        />

        <ellipse cx="82" cy="217" rx="34" ry="6" fill="rgba(4,20,18,0.52)" />
        <ellipse cx="338" cy="217" rx="34" ry="6" fill="rgba(4,20,18,0.52)" />
        <line x1="26" y1="217" x2="394" y2="217" stroke="rgba(143,199,190,0.22)" strokeWidth="1" />

        <path d="M 134 102 Q 210 88 286 102" fill="none" stroke="rgba(230,194,88,0.42)" strokeWidth="2" strokeDasharray="4 4" />
        <motion.circle
          cy="95"
          r="4.5"
          fill={gold}
          animate={{ cx: [138, 282, 138] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />

        <g>
          <path d="M 65 96 L 56 126 L 62 142" fill="none" stroke="#184C5A" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="63" cy="144" r="4" fill="#C58860" />
          <rect x="49" y="136" width="15" height="20" rx="2" fill="#FBF9F4" stroke={gold} strokeWidth="1.2" transform="rotate(-10 56 146)" />

          <path d="M 70 144 L 68 209 L 78 209 L 81 158 L 85 209 L 95 209 L 93 144 Z" fill="#173842" />
          <path d="M 65 215 C 65 210 73 208 79 210 L 79 216 L 65 216 Z" fill="#14191B" />
          <path d="M 85 210 C 91 208 99 210 99 215 L 99 216 L 85 216 Z" fill="#14191B" />

          <path d="M 62 94 C 62 88 102 88 102 94 L 100 146 L 64 146 Z" fill="#1E5A6A" />
          <polygon points="75,90 89,90 82,114" fill="#FFFFFF" />
          <polygon points="80,94 84,94 83,111 81,111" fill={gold} />
          <path d="M 99 97 L 116 113 L 130 103" fill="none" stroke="#1E5A6A" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="132" cy="102" r="4" fill="#C58860" />

          <rect x="77" y="79" width="10" height="12" rx="4" fill="#B57852" />
          <circle cx="69" cy="68" r="3" fill="#C58860" />
          <circle cx="95" cy="68" r="3" fill="#C58860" />
          <path d="M 68 62 C 67 44 96 42 97 60 C 96 54 91 52 84 52 C 76 52 71 56 68 62 Z" fill="#1F1815" />
          <path d="M 70 65 C 70 53 94 53 94 65 C 94 76 88 82 82 82 C 76 82 70 76 70 65 Z" fill="#C58860" />
          <path d="M 69 62 C 71 49 85 45 94 51 C 97 55 96 62 94 66 C 93 58 88 55 81 56 C 75 56 71 59 69 65 Z" fill="#1F1815" />
          <path d="M 74 63 Q 77 61 80 63 M 84 63 Q 87 61 90 63" fill="none" stroke="#1F1815" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="77" cy="67" r="1.4" fill="#1B1B1D" />
          <circle cx="87" cy="67" r="1.4" fill="#1B1B1D" />
          <path d="M 82 67 L 82 71.5 L 83.5 72" fill="none" stroke="#9F6442" strokeWidth="1" strokeLinecap="round" />
          <path d="M 78 74.5 Q 82 77.5 86 74.5" fill="none" stroke="#6E3B2E" strokeWidth="1.4" strokeLinecap="round" />

          <rect x="44" y="219" width="76" height="14" rx="4" fill="rgba(255,255,255,0.1)" />
          <text x="82" y="229" textAnchor="middle" fontSize="9" fontWeight="700" fill="#E6F2EF" fontFamily="'Figtree', sans-serif">
            {leftLabel}
          </text>
        </g>

        <g>
          <path d="M 317 72 C 316 42 359 42 359 72 L 361 102 C 355 106 321 106 315 102 Z" fill="#1D1613" />
          <path d="M 322 50 C 330 43 348 43 354 52" fill="none" stroke="#362A24" strokeWidth="2.5" strokeLinecap="round" />

          <path d="M 355 96 L 364 124 L 357 140" fill="none" stroke="#1B766B" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="356" cy="141" r="3.8" fill="#D89C74" />
          <rect x="355" y="130" width="16" height="22" rx="2" fill="#062824" stroke={gold} strokeWidth="1.3" transform="rotate(8 363 141)" />
          <path d="M 359 140 L 362 143 L 367 137" fill="none" stroke={gold} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

          <path d="M 326 144 L 325 209 L 335 209 L 338 158 L 341 209 L 351 209 L 350 144 Z" fill="#14322E" />
          <path d="M 322 215 C 322 210 330 208 335 210 L 335 216 L 322 216 Z" fill="#111A18" />
          <path d="M 341 210 C 346 208 354 210 354 215 L 354 216 L 341 216 Z" fill="#111A18" />

          <path d="M 320 94 C 320 88 356 88 356 94 L 354 146 L 322 146 Z" fill="#1B766B" />
          <polygon points="331,90 345,90 338,118" fill="#FBF9F4" />
          <path d="M 331 90 L 338 118 L 345 90" fill="none" stroke={gold} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M 321 97 L 304 113 L 290 103" fill="none" stroke="#1B766B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="288" cy="102" r="3.8" fill="#D89C74" />

          <rect x="333" y="79" width="10" height="12" rx="4" fill="#C68B64" />
          <path d="M 326 65 C 326 53 350 53 350 65 C 350 76 344 82 338 82 C 332 82 326 76 326 65 Z" fill="#D89C74" />
          <path d="M 323 65 C 323 48 343 44 352 53 C 355 58 354 64 351 67 C 349 59 343 56 338 59 C 333 56 327 59 323 65 Z" fill="#1D1613" />
          <path d="M 330 63 Q 333 61 336 63 M 340 63 Q 343 61 346 63" fill="none" stroke="#1D1613" strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="333" cy="67" r="1.4" fill="#1B1B1D" />
          <circle cx="343" cy="67" r="1.4" fill="#1B1B1D" />
          <path d="M 338 67 L 338 71 L 339.2 71.8" fill="none" stroke="#AD704D" strokeWidth="1" strokeLinecap="round" />
          <path d="M 334 74.5 Q 338 78 342 74.5" fill="none" stroke="#7A3D31" strokeWidth="1.4" strokeLinecap="round" />

          <rect x="300" y="219" width="76" height="14" rx="4" fill="rgba(230,194,88,0.2)" />
          <text x="338" y="229" textAnchor="middle" fontSize="9" fontWeight="700" fill="#F5DC89" fontFamily="'Figtree', sans-serif">
            FARE Team
          </text>
        </g>

        <g transform="translate(132 18)">
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="0" y="0" width="156" height="44" rx="8" fill="#FBF9F4" stroke={gold} strokeWidth="1.4" />
            <circle cx="24" cy="22" r="12" fill={green} />
            <text x="24" y="26.5" textAnchor="middle" fontSize="13" fontWeight="700" fill={gold} fontFamily="'Figtree', sans-serif">
              ?
            </text>
            <text x="44" y="20" fontSize="9.5" fontWeight="700" letterSpacing="0.6" fill="#966E1B" fontFamily="'Figtree', sans-serif">
              DIRECT Q &amp; A
            </text>
            <text x="44" y="34" fontSize="11" fontWeight="700" fill={green} fontFamily="'Figtree', sans-serif">
              {topSub}
            </text>
          </motion.g>
        </g>

        <g transform="translate(142 138)">
          <motion.g
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            <rect x="0" y="0" width="136" height="34" rx="8" fill="#062824" stroke={gold} strokeWidth="1.2" />
            <circle cx="20" cy="17" r="8" fill={gold} />
            <path d="M 16.5 17 L 19 19.5 L 23.5 14.5" fill="none" stroke={greenDeep} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x="34" y="21" fontSize="11" fontWeight="700" fill="#FFFFFF" fontFamily="'Figtree', sans-serif">
              Verified answers
            </text>
          </motion.g>
        </g>

        <g transform="translate(14 238)">
          {[
            { x: 0, label: pills[0] },
            { x: 133, label: pills[1] },
            { x: 266, label: pills[2] },
          ].map((pill) => (
            <g key={pill.label} transform={`translate(${pill.x} 0)`}>
              <rect x="0" y="0" width="126" height="34" rx="8" fill="#0B3E38" stroke="rgba(230,194,88,0.45)" strokeWidth="1.2" />
              <circle cx="16" cy="17" r="6" fill={gold} />
              <path d="M 13.4 17 L 15.3 18.9 L 18.8 15.2" fill="none" stroke={greenDeep} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <text x="28" y="20.5" fontSize="10" fontWeight="700" fill="#FFFFFF" fontFamily="'Figtree', sans-serif">
                {pill.label}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}

export function FaqAccordionSection({
  heading,
  items,
  leftLabel,
  topSub,
  pills,
  afterContent,
}: {
  heading: string
  items: FaqEntry[]
  leftLabel?: string
  topSub?: string
  pills?: [string, string, string]
  afterContent?: ReactNode
}) {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(() => new Set([0]))
  const baseId = useId()

  const allExpanded = openIndexes.size === items.length && items.length > 0

  const toggleItem = (idx: number) => {
    setOpenIndexes((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIndexes(new Set())
    } else {
      setOpenIndexes(new Set(items.map((_, idx) => idx)))
    }
  }

  return (
    <section style={{ ...sectionStyle, paddingTop: 40, paddingBottom: 52, overflow: 'clip' }}>
      <div style={wrap}>
        <Reveal>
          <div className="fare-faq-grid">
            <div className="fare-faq-aside">
              <h2
                style={{
                  margin: 0,
                  color: green,
                  fontWeight: 600,
                  letterSpacing: tight,
                  fontSize: 'clamp(28px, 2.8cqw, 40px)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                {heading}
              </h2>
              <div style={{ marginTop: 16 }}>
                <button
                  type="button"
                  onClick={toggleAll}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '8px 14px',
                    borderRadius: 999,
                    border: '1px solid rgba(10,61,55,0.14)',
                    background: '#FFFFFF',
                    color: green,
                    fontFamily: 'inherit',
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                </button>
              </div>
              <FaqQuestionsIllustration leftLabel={leftLabel} topSub={topSub} pills={pills} />
            </div>

            <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 10 }}>
              {items.map((item, idx) => {
                const isOpen = openIndexes.has(idx)
                const panelId = `${baseId}-panel-${idx}`
                const triggerId = `${baseId}-trigger-${idx}`
                return (
                  <li
                    key={item.question}
                    style={{
                      listStyle: 'none',
                      background: '#FFFFFF',
                      borderRadius: 8,
                      border: isOpen ? '1px solid rgba(196,150,43,0.45)' : '1px solid rgba(10,61,55,0.1)',
                      boxShadow: isOpen ? '0 10px 26px -18px rgba(6,38,34,0.22)' : 'none',
                      overflow: 'hidden',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                    }}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        border: 0,
                        margin: 0,
                        padding: '15px 18px',
                        background: isOpen ? '#FFFFFF' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 14,
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                      }}
                    >
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          fontSize: 17,
                          lineHeight: 1.4,
                          fontWeight: 600,
                          color: green,
                          minWidth: 0,
                        }}
                      >
                        <ChatCircleDots
                          aria-hidden="true"
                          size={20}
                          weight="duotone"
                          style={{ color: isOpen ? darkGold : '#5E7471', flex: 'none', transition: 'color 0.2s ease' }}
                        />
                        <span>{item.question}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '50%',
                          background: isOpen ? green : '#F4F0E5',
                          color: isOpen ? gold : green,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                          transition: 'background-color 0.2s ease, color 0.2s ease',
                        }}
                      >
                        <CaretDown
                          size={14}
                          weight="bold"
                          style={{
                            transition: 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          }}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: EASE }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div
                            style={{
                              borderTop: '1px solid rgba(10,61,55,0.08)',
                              background: '#FAF6EC',
                              padding: '14px 20px 16px 50px',
                            }}
                          >
                            <p
                              style={{
                                margin: 0,
                                fontSize: 16.5,
                                lineHeight: 1.5,
                                color: '#1D1D1F',
                                textWrap: 'pretty',
                              }}
                            >
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
          </div>
          {afterContent}
        </Reveal>
      </div>
    </section>
  )
}
