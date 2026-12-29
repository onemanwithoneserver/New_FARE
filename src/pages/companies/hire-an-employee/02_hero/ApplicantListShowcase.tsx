import { ArrowRight, CheckCircle, Star } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { EASE } from '../../../../shared/theme'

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
      className="w-[40px] h-[40px] rounded-full [border:1px_solid_rgba(10,61,55,0.1)] inline-flex items-center justify-center overflow-hidden flex-none" style={{ background: row.avatarBg }}
    >
      <svg viewBox="0 0 40 40" className="w-[40px] h-[40px] block">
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
      className="relative w-[48px] h-[48px] inline-flex items-center justify-center flex-none"
    >
      <svg viewBox="0 0 48 48" className="w-[48px] h-[48px] block [transform:rotate(-90deg)]">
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
        className="absolute text-[11.5px] leading-[1] font-bold text-[#0A3D37] tabular-nums"
      >
        {value}%
      </span>
    </div>
  )
}

export function ApplicantListShowcase() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="w-full">
      <div className="fare-app-desk">
        <div
          className="grid grid-cols-[minmax(200px,1.8fr)_minmax(145px,1.25fr)_minmax(104px,0.72fr)_74px_minmax(98px,0.72fr)_minmax(94px,0.72fr)_98px] items-center gap-[12px] py-[15px] px-[24px] [border-bottom:1px_solid_rgba(10,61,55,0.09)] bg-[#FBF9F4] text-[12px] font-bold tracking-[0.07em] text-[#5E6B69] uppercase"
        >
          <span>Candidate</span>
          <span>Job</span>
          <span>Stage</span>
          <span className="text-center">Match</span>
          <span className="whitespace-nowrap">Your Rating</span>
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
                className={`[transition:background-color_0.2s_ease] ${(idx < applicants.length - 1) ? "[border-bottom:1px_solid_rgba(10,61,55,0.07)]" : "border-b-0"} ${(isSelected) ? "bg-[#F8F5EC]" : "bg-[#FFFFFF]"}`}
              >
                <div
                  className="fare-applicant-row grid grid-cols-[minmax(200px,1.8fr)_minmax(145px,1.25fr)_minmax(104px,0.72fr)_74px_minmax(98px,0.72fr)_minmax(94px,0.72fr)_98px] items-center gap-[12px] py-[16px] px-[24px]"
                >
                  <div className="flex items-center gap-[13px] min-w-0">
                    <CandidateAvatar row={row} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-[8px] flex-wrap">
                        <span className="text-[15.5px] font-bold text-[#0A3D37] tracking-[-0.018em]">
                          {row.name}
                        </span>
                        {row.badge && (
                          <motion.span
                            animate={{ opacity: [0.85, 1, 0.85] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                            className="inline-flex items-center gap-[4px] py-[2px] px-[8px] rounded-full bg-[#E3F1EE] text-[#117A55] text-[11.5px] font-bold leading-[1.2]"
                          >
                            <span className="w-[5px] h-[5px] rounded-full bg-[#118B5B]" />
                            <span>{row.badge}</span>
                          </motion.span>
                        )}
                      </div>
                      <p
                        className="mt-[2px] mx-0 mb-0 text-[13.5px] leading-[1.4] text-[#3F484A] overflow-hidden text-ellipsis whitespace-nowrap"
                      >
                        {row.summary}
                      </p>
                    </div>
                  </div>

                  <p className="m-0 text-[14.5px] leading-[1.4] font-medium text-[#0A3D37]">
                    {row.job}
                  </p>

                  <div>
                    <span
                      className="inline-flex items-center py-[5px] px-[11px] rounded-full text-[12.5px] font-bold whitespace-nowrap" style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}
                    >
                      {row.stage}
                    </span>
                  </div>

                  <div className="flex justify-center">
                    <MatchRing value={row.match} delay={idx * 0.08} />
                  </div>

                  <div>
                    {row.ratingStar ? (
                      <span className="inline-flex items-center gap-[5px] text-[14.5px] font-bold text-[#966E1B] whitespace-nowrap">
                        <Star size={14} weight="fill" className="text-[#E6C258]" />
                        <span>{row.rating}</span>
                      </span>
                    ) : (
                      <span className="text-[14px] font-medium text-[#6E787A] whitespace-nowrap">
                        {row.rating}
                      </span>
                    )}
                  </div>

                  <span className="text-[14px] font-medium text-[#6E787A] whitespace-nowrap">
                    {row.applied}
                  </span>

                  <div className="flex justify-end">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedId((curr) => (curr === row.id ? null : row.id))}
                      aria-expanded={isSelected}
                      className={`inline-flex items-center justify-center gap-[6px] py-[8px] px-[16px] rounded-full bg-[#0A3D37] [font-family:inherit] text-[13.5px] font-semibold cursor-pointer whitespace-nowrap ${(isSelected) ? "[border:1px_solid_#E6C258]" : "[border:1px_solid_transparent]"} ${(isSelected) ? "text-[#E6C258]" : "text-[#FFFFFF]"}`}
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
                      className="overflow-hidden"
                    >
                      <div
                        className="pt-[10px] pr-[24px] pb-[14px] pl-[77px] flex flex-wrap items-center justify-between gap-[10px] text-[13.5px] text-[#0A3D37]"
                      >
                        <span className="inline-flex items-center gap-[7px] font-semibold">
                          <CheckCircle size={16} weight="fill" className="text-[#118B5B]" />
                          <span>{row.verifiedNote}</span>
                        </span>
                        <span className="text-[#966E1B] font-semibold">Sample HR preview on FARE</span>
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
        <div className="fare-app-mob-grid p-[14px] bg-[#FBF9F4]">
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
                className={`rounded-[8px] p-[14px] grid gap-[10px] ${(isSelected) ? "bg-[#F8F5EC]" : "bg-[#FFFFFF]"} ${(isSelected) ? "[border:1px_solid_#E6C258]" : "[border:1px_solid_rgba(10,61,55,0.1)]"}`}
              >
                <div className="flex items-center justify-between gap-[10px]">
                  <div className="flex items-center gap-[10px] min-w-0">
                    <CandidateAvatar row={row} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-[6px] flex-wrap">
                        <span className="text-[15px] font-bold text-[#0A3D37]">{row.name}</span>
                        {row.badge && (
                          <span
                            className="py-[2px] px-[7px] rounded-full bg-[#E3F1EE] text-[#117A55] text-[11px] font-bold"
                          >
                            {row.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-[2px] mx-0 mb-0 text-[13px] text-[#3F484A] leading-[1.35]">{row.summary}</p>
                    </div>
                  </div>
                  <MatchRing value={row.match} delay={idx * 0.06} />
                </div>

                <div className="flex items-center justify-between gap-[8px] flex-wrap">
                  <span className="text-[13.5px] font-semibold text-[#0A3D37]">{row.job}</span>
                  <span
                    className="py-[4px] px-[10px] rounded-full text-[12px] font-bold" style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}
                  >
                    {row.stage}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-[8px] [border-top:1px_solid_rgba(10,61,55,0.07)] pt-[9px]">
                  <span className={`text-[12.5px] ${(row.ratingStar) ? "text-[#966E1B]" : "text-[#6E787A]"} ${(row.ratingStar) ? "font-bold" : "font-medium"}`}>
                    {row.rating} · {row.applied}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedId((curr) => (curr === row.id ? null : row.id))}
                    className={`py-[5px] px-[12px] rounded-full border-0 bg-[#0A3D37] [font-family:inherit] text-[12.5px] font-semibold cursor-pointer ${(isSelected) ? "text-[#E6C258]" : "text-[#FFFFFF]"}`}
                  >
                    {isSelected ? 'Close' : 'Review'}
                  </button>
                </div>

                {isSelected && (
                  <div className="flex items-center gap-[6px] text-[12.5px] font-semibold text-[#117A55]">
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
