import { ArrowRight, CheckCircle, Star } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { EASE, gold, green, grey, tight } from '../../../../shared/theme'

interface ApplicantRow {
  id: string
  name: string
  badge?: string
  summary: string
  job: string
  stage: 'Applied' | 'Shortlisted' | 'Not selected'
  match: number
  rating: string
  ratingStar?: boolean
  applied: string
  verifiedNote: string
  avatarBg: string
  shirtColor: string
  hairStyle: 'short' | 'bun' | 'long' | 'parted'
  skinColor: string
}

const applicants: ApplicantRow[] = [
  {
    id: 'naveen',
    name: 'Naveen Kumar',
    badge: 'New',
    summary: 'Telecaller turning enquiries into site visits',
    job: 'Telecaller for site visit bookings',
    stage: 'Applied',
    match: 99,
    rating: '2 to watch',
    applied: '20 hours ago',
    verifiedNote: 'ID verified · Scored 99% on objection handling',
    avatarBg: '#E3EEF7',
    shirtColor: '#1E4E8C',
    hairStyle: 'short',
    skinColor: '#A96E4B',
  },
  {
    id: 'sravani',
    name: 'Sravani Patel',
    summary: 'MBA fresher, ready for site visits and calling',
    job: 'Telecaller for site visit bookings',
    stage: 'Shortlisted',
    match: 84,
    rating: '2 to watch',
    applied: '20 hours ago',
    verifiedNote: 'ID verified · Completed 14 mock discovery calls',
    avatarBg: '#F9E6E2',
    shirtColor: '#B83B35',
    hairStyle: 'bun',
    skinColor: '#DFAA84',
  },
  {
    id: 'anusha',
    name: 'Anusha Reddy',
    summary: 'Relationship manager for apartments',
    job: 'Sales Executive, apartments',
    stage: 'Shortlisted',
    match: 92,
    rating: '4.5 of 5',
    ratingStar: true,
    applied: '2 days ago',
    verifiedNote: 'ID verified · Top benchmark on high-rise walk-throughs',
    avatarBg: '#DFF1EB',
    shirtColor: '#0F6A57',
    hairStyle: 'long',
    skinColor: '#C88D63',
  },
  {
    id: 'lavanya',
    name: 'Lavanya K',
    summary: 'Sales executive, villas and apartments',
    job: 'Sales Executive, apartments',
    stage: 'Not selected',
    match: 57,
    rating: '3 to watch',
    applied: '3 days ago',
    verifiedNote: 'ID verified · Needs follow-up cadence practice',
    avatarBg: '#EDE7F6',
    shirtColor: '#5B4B8A',
    hairStyle: 'parted',
    skinColor: '#D99F78',
  },
]

const stageStyles: Record<ApplicantRow['stage'], { bg: string; color: string; border: string }> = {
  Applied: { bg: '#E3F1EE', color: '#0A3D37', border: 'rgba(10,61,55,0.12)' },
  Shortlisted: { bg: '#FBF2DA', color: '#966E1B', border: 'rgba(150,110,27,0.22)' },
  'Not selected': { bg: '#F1F3F2', color: '#5D6667', border: 'rgba(63,72,74,0.14)' },
}

function CandidateAvatar({ row }: { row: ApplicantRow }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: row.avatarBg,
        border: '1px solid rgba(10,61,55,0.1)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        flex: 'none',
      }}
    >
      <svg viewBox="0 0 40 40" style={{ width: 40, height: 40, display: 'block' }}>
        <path d="M8 40 C8 30 14 27 20 27 C26 27 32 30 32 40 Z" fill={row.shirtColor} />
        <rect x="17" y="22" width="6" height="7" rx="2" fill={row.skinColor} />
        {row.hairStyle === 'bun' && <circle cx="20" cy="8" r="4.5" fill="#1F1916" />}
        {row.hairStyle === 'long' && (
          <path d="M11 16 C11 8 29 8 29 16 L30 28 L10 28 Z" fill="#1F1916" />
        )}
        {row.hairStyle === 'parted' && (
          <path d="M11.5 16 C11.5 8.5 28.5 8.5 28.5 16 L29 26 L11 26 Z" fill="#231B17" />
        )}
        <circle cx="20" cy="17" r="7" fill={row.skinColor} />
        {row.hairStyle === 'short' && (
          <path d="M13 16 C13 10 27 10 27 16 C25 13 15 13 13 16 Z" fill="#1E1815" />
        )}
        {row.hairStyle === 'bun' && (
          <path d="M13 15.5 C13 10 27 10 27 15.5 C24 13.5 16 13.5 13 15.5 Z" fill="#1F1916" />
        )}
        {(row.hairStyle === 'long' || row.hairStyle === 'parted') && (
          <path d="M13 16 C14 11 26 11 27 16 C24 13.5 21 13 20 14.5 C18.5 13 15 13.5 13 16 Z" fill="#1F1916" />
        )}
        <circle cx="17.5" cy="17.2" r="0.9" fill="#1B1B1D" />
        <circle cx="22.5" cy="17.2" r="0.9" fill="#1B1B1D" />
        <path d="M18 20.5 Q20 22 22 20.5" fill="none" stroke="#6E3B2E" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function MatchRing({ value, delay = 0 }: { value: number; delay?: number }) {
  const r = 19
  const circumference = 2 * Math.PI * r
  const offset = circumference * (1 - value / 100)
  const strokeColor = value >= 80 ? '#118B5B' : '#C99B2B'
  const trackColor = value >= 80 ? 'rgba(17, 139, 91, 0.14)' : 'rgba(201, 155, 43, 0.18)'

  return (
    <div
      style={{
        position: 'relative',
        width: 48,
        height: 48,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none',
      }}
    >
      <svg viewBox="0 0 48 48" style={{ width: 48, height: 48, display: 'block', transform: 'rotate(-90deg)' }}>
        <circle cx="24" cy="24" r={r} fill="none" stroke={trackColor} strokeWidth="3.5" />
        <motion.circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.85, delay, ease: EASE }}
        />
      </svg>
      <span
        style={{
          position: 'absolute',
          fontSize: 11.5,
          lineHeight: 1,
          fontWeight: 700,
          color: green,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value}%
      </span>
    </div>
  )
}

export function ApplicantListShowcase() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div style={{ width: '100%' }}>
      <div className="fare-app-desk">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(200px, 1.8fr) minmax(145px, 1.25fr) minmax(104px, 0.72fr) 74px minmax(98px, 0.72fr) minmax(94px, 0.72fr) 98px',
            alignItems: 'center',
            gap: 12,
            padding: '15px 24px',
            borderBottom: '1px solid rgba(10,61,55,0.09)',
            background: '#FBF9F4',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.07em',
            color: '#5E6B69',
            textTransform: 'uppercase',
          }}
        >
          <span>Candidate</span>
          <span>Job</span>
          <span>Stage</span>
          <span style={{ textAlign: 'center' }}>Match</span>
          <span style={{ whiteSpace: 'nowrap' }}>Your Rating</span>
          <span>Applied</span>
          <span />
        </div>

        <div>
          {applicants.map((row, idx) => {
            const st = stageStyles[row.stage]
            const isSelected = selectedId === row.id
            return (
              <motion.div
                key={row.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE }}
                style={{
                  borderBottom: idx < applicants.length - 1 ? '1px solid rgba(10,61,55,0.07)' : 0,
                  background: isSelected ? '#F8F5EC' : '#FFFFFF',
                  transition: 'background-color 0.2s ease',
                }}
              >
                <div
                  className="fare-applicant-row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(200px, 1.8fr) minmax(145px, 1.25fr) minmax(104px, 0.72fr) 74px minmax(98px, 0.72fr) minmax(94px, 0.72fr) 98px',
                    alignItems: 'center',
                    gap: 12,
                    padding: '16px 24px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 13, minWidth: 0 }}>
                    <CandidateAvatar row={row} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 15.5, fontWeight: 700, color: green, letterSpacing: tight }}>
                          {row.name}
                        </span>
                        {row.badge && (
                          <motion.span
                            animate={{ opacity: [0.85, 1, 0.85] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              padding: '2px 8px',
                              borderRadius: 999,
                              background: '#E3F1EE',
                              color: '#117A55',
                              fontSize: 11.5,
                              fontWeight: 700,
                              lineHeight: 1.2,
                            }}
                          >
                            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#118B5B' }} />
                            <span>{row.badge}</span>
                          </motion.span>
                        )}
                      </div>
                      <p
                        style={{
                          margin: '2px 0 0',
                          fontSize: 13.5,
                          lineHeight: 1.4,
                          color: grey,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {row.summary}
                      </p>
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.4, fontWeight: 500, color: green }}>
                    {row.job}
                  </p>

                  <div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '5px 11px',
                        borderRadius: 999,
                        background: st.bg,
                        color: st.color,
                        border: `1px solid ${st.border}`,
                        fontSize: 12.5,
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.stage}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <MatchRing value={row.match} delay={idx * 0.08} />
                  </div>

                  <div>
                    {row.ratingStar ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 14.5, fontWeight: 700, color: '#966E1B', whiteSpace: 'nowrap' }}>
                        <Star size={14} weight="fill" style={{ color: gold }} />
                        <span>{row.rating}</span>
                      </span>
                    ) : (
                      <span style={{ fontSize: 14, fontWeight: 500, color: '#6E787A', whiteSpace: 'nowrap' }}>
                        {row.rating}
                      </span>
                    )}
                  </div>

                  <span style={{ fontSize: 14, fontWeight: 500, color: '#6E787A', whiteSpace: 'nowrap' }}>
                    {row.applied}
                  </span>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedId((curr) => (curr === row.id ? null : row.id))}
                      aria-expanded={isSelected}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        padding: '8px 16px',
                        borderRadius: 999,
                        border: isSelected ? `1px solid ${gold}` : '1px solid transparent',
                        background: green,
                        color: isSelected ? gold : '#FFFFFF',
                        fontFamily: 'inherit',
                        fontSize: 13.5,
                        fontWeight: 600,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <span>{isSelected ? 'Close' : 'Review'}</span>
                      <ArrowRight size={13} weight="bold" />
                    </motion.button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          padding: '10px 24px 14px 77px',
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          fontSize: 13.5,
                          color: green,
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
                          <CheckCircle size={16} weight="fill" style={{ color: '#118B5B' }} />
                          <span>{row.verifiedNote}</span>
                        </span>
                        <span style={{ color: '#966E1B', fontWeight: 600 }}>Sample HR preview on FARE</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="fare-app-mob">
        <div className="fare-app-mob-grid" style={{ padding: 14, background: '#FBF9F4' }}>
          {applicants.map((row, idx) => {
            const st = stageStyles[row.stage]
            const isSelected = selectedId === row.id
            return (
              <motion.div
                key={row.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE }}
                style={{
                  background: isSelected ? '#F8F5EC' : '#FFFFFF',
                  border: isSelected ? `1px solid ${gold}` : '1px solid rgba(10,61,55,0.1)',
                  borderRadius: 8,
                  padding: 14,
                  display: 'grid',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <CandidateAvatar row={row} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 15, fontWeight: 700, color: green }}>{row.name}</span>
                        {row.badge && (
                          <span
                            style={{
                              padding: '2px 7px',
                              borderRadius: 999,
                              background: '#E3F1EE',
                              color: '#117A55',
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            {row.badge}
                          </span>
                        )}
                      </div>
                      <p style={{ margin: '2px 0 0', fontSize: 13, color: grey, lineHeight: 1.35 }}>{row.summary}</p>
                    </div>
                  </div>
                  <MatchRing value={row.match} delay={idx * 0.06} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: green }}>{row.job}</span>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: st.bg,
                      color: st.color,
                      border: `1px solid ${st.border}`,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {row.stage}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, borderTop: '1px solid rgba(10,61,55,0.07)', paddingTop: 9 }}>
                  <span style={{ fontSize: 12.5, color: row.ratingStar ? '#966E1B' : '#6E787A', fontWeight: row.ratingStar ? 700 : 500 }}>
                    {row.rating} · {row.applied}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedId((curr) => (curr === row.id ? null : row.id))}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 999,
                      border: 0,
                      background: green,
                      color: isSelected ? gold : '#FFFFFF',
                      fontFamily: 'inherit',
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {isSelected ? 'Close' : 'Review'}
                  </button>
                </div>

                {isSelected && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600, color: '#117A55' }}>
                    <CheckCircle size={14} weight="fill" />
                    <span>{row.verifiedNote}</span>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
