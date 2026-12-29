import { LockKey, MagnifyingGlass, ShieldCheck, SlidersHorizontal, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { Reveal } from '../../../../shared/motion'
import { CardSkeletonGrid } from '../../../../shared/ProgressiveMedia'
import { useFilterSkeleton } from '../../../../shared/useFilterSkeleton'
import { SelectField } from '../../../../shared/SelectField'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, EASE, gold, green, grey, h2, h3, h3Small, sageMist, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button } from '../../../../shared/ui'
import {
  directoryCopy,
  languageOptions,
  modeOptions,
  segmentOptions,
  skillOptions,
  trainerProfiles,
  type DirectoryProps,
  type TrainerProfileCard,
} from './data'

const fieldStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  boxSizing: 'border-box',
  fontFamily: 'inherit',
  fontWeight: 600,
  fontSize: 16.5,
  lineHeight: 1.4,
  color: green,
  background: 'none',
  border: 0,
  padding: '2px 0',
  minHeight: 28,
}

function TrainerPortraitSvg({ index }: { index: TrainerProfileCard['portraitIndex'] }) {
  if (index === 0) {
    return (
      <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="-100 60 600 330" style={{ display: 'block', width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="tg0" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E1ECE6" />
            <stop offset="1" stopColor="#96D3CC" />
          </linearGradient>
        </defs>
        <rect x="-400" width="1200" height="500" fill="url(#tg0)" />
        <circle cx="330" cy="70" r="120" fill="#fff" opacity=".08" />
        <circle cx="40" cy="440" r="140" fill="#fff" opacity=".06" />
        <path d="M118 190c-6 90 4 170 24 210h116c20-40 30-120 24-210-10-70-154-70-164 0z" fill="#1F1712" />
        <path d="M60 500c6-96 60-142 140-142s134 46 140 142z" fill="#2F7F76" />
        <path d="M170 296h60v84c0 18-60 18-60 0z" fill="#B97A52" />
        <path d="M170 360l30 34 30-34 18 14-48 44-48-44z" fill="#fff" opacity=".9" />
        <ellipse cx="134" cy="226" rx="12" ry="18" fill="#B97A52" />
        <ellipse cx="266" cy="226" rx="12" ry="18" fill="#B97A52" />
        <ellipse cx="200" cy="222" rx="68" ry="88" fill="#B97A52" />
        <path d="M124 212c-10-80 28-122 78-122s86 42 76 122c-10-40-30-66-58-74-20 18-52 24-80 22-8 12-14 30-16 52z" fill="#1F1712" />
        <circle cx="174" cy="214" r="6" fill="#1B1B1F" />
        <circle cx="226" cy="214" r="6" fill="#1B1B1F" />
        <path d="M160 196q14-8 28 0M212 196q14-8 28 0" stroke="#1F1712" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M200 222v26q0 6 8 6" stroke="#000" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M182 262q18 14 36 0" stroke="#7A3B2E" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="-100 60 600 330" style={{ display: 'block', width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="tg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3EDDC" />
            <stop offset="1" stopColor="#E3D3A2" />
          </linearGradient>
        </defs>
        <rect x="-400" width="1200" height="500" fill="url(#tg1)" />
        <circle cx="330" cy="70" r="120" fill="#fff" opacity=".08" />
        <circle cx="40" cy="440" r="140" fill="#fff" opacity=".06" />
        <path d="M60 500c6-96 60-142 140-142s134 46 140 142z" fill="#2F7F76" />
        <path d="M170 296h60v84c0 18-60 18-60 0z" fill="#A86E46" />
        <path d="M170 360l30 34 30-34 18 14-48 44-48-44z" fill="#fff" opacity=".9" />
        <ellipse cx="134" cy="226" rx="12" ry="18" fill="#A86E46" />
        <ellipse cx="266" cy="226" rx="12" ry="18" fill="#A86E46" />
        <ellipse cx="200" cy="222" rx="68" ry="88" fill="#A86E46" />
        <path d="M130 190c-4-58 30-96 70-96s74 38 70 96c-6-26-18-38-30-42-18 10-52 12-82 2-10 10-24 22-28 40z" fill="#2B211B" />
        <path d="M136 222c2 58 30 92 64 92s62-34 64-92c-6 22-14 30-22 34-12-10-26-12-42-12s-30 2-42 12c-8-4-16-12-22-34z" fill="#2B211B" opacity=".92" />
        <circle cx="174" cy="214" r="6" fill="#1B1B1F" />
        <circle cx="226" cy="214" r="6" fill="#1B1B1F" />
        <path d="M160 196q14-8 28 0M212 196q14-8 28 0" stroke="#2B211B" strokeWidth="5" fill="none" strokeLinecap="round" />
        <g fill="none" stroke="#1B1B1F" strokeWidth="4">
          <rect x="154" y="200" width="40" height="28" rx="8" />
          <rect x="206" y="200" width="40" height="28" rx="8" />
          <path d="M194 212h12" />
        </g>
        <path d="M200 222v26q0 6 8 6" stroke="#000" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M184 268q16 10 32 0" stroke="#fff" strokeOpacity=".75" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  if (index === 2) {
    return (
      <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="-100 60 600 330" style={{ display: 'block', width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="tg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E1ECE6" />
            <stop offset="1" stopColor="#96D3CC" />
          </linearGradient>
        </defs>
        <rect x="-400" width="1200" height="500" fill="url(#tg2)" />
        <circle cx="330" cy="70" r="120" fill="#fff" opacity=".08" />
        <circle cx="40" cy="440" r="140" fill="#fff" opacity=".06" />
        <path d="M60 500c6-96 60-142 140-142s134 46 140 142z" fill="#8A6620" />
        <path d="M170 296h60v84c0 18-60 18-60 0z" fill="#D19A6C" />
        <path d="M170 360l30 34 30-34 18 14-48 44-48-44z" fill="#fff" opacity=".9" />
        <ellipse cx="134" cy="226" rx="12" ry="18" fill="#D19A6C" />
        <ellipse cx="266" cy="226" rx="12" ry="18" fill="#D19A6C" />
        <ellipse cx="200" cy="222" rx="68" ry="88" fill="#D19A6C" />
        <circle cx="200" cy="82" r="30" fill="#1F1712" />
        <path d="M126 204c-8-70 28-112 74-112s82 42 74 112c-8-38-28-60-56-66-22 14-52 18-76 12-8 14-14 32-16 54z" fill="#1F1712" />
        <circle cx="174" cy="214" r="6" fill="#1B1B1F" />
        <circle cx="226" cy="214" r="6" fill="#1B1B1F" />
        <path d="M160 196q14-8 28 0M212 196q14-8 28 0" stroke="#1F1712" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M200 222v26q0 6 8 6" stroke="#000" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M182 262q18 14 36 0" stroke="#7A3B2E" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  if (index === 3) {
    return (
      <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="-100 60 600 330" style={{ display: 'block', width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="tg3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3EDDC" />
            <stop offset="1" stopColor="#E3D3A2" />
          </linearGradient>
        </defs>
        <rect x="-400" width="1200" height="500" fill="url(#tg3)" />
        <circle cx="330" cy="70" r="120" fill="#fff" opacity=".08" />
        <circle cx="40" cy="440" r="140" fill="#fff" opacity=".06" />
        <path d="M60 500c6-96 60-142 140-142s134 46 140 142z" fill="#134E47" />
        <path d="M170 296h60v84c0 18-60 18-60 0z" fill="#B57650" />
        <path d="M170 360l30 34 30-34 18 14-48 44-48-44z" fill="#fff" opacity=".9" />
        <ellipse cx="134" cy="226" rx="12" ry="18" fill="#B57650" />
        <ellipse cx="266" cy="226" rx="12" ry="18" fill="#B57650" />
        <ellipse cx="200" cy="222" rx="68" ry="88" fill="#B57650" />
        <path d="M124 206c-14-74 26-118 78-118 50 0 90 40 76 118-6-34-18-50-30-56-8 12-28 18-44 10-16 10-38 10-52 0-12 10-24 26-28 46z" fill="#1F1712" />
        <circle cx="174" cy="214" r="6" fill="#1B1B1F" />
        <circle cx="226" cy="214" r="6" fill="#1B1B1F" />
        <path d="M160 196q14-8 28 0M212 196q14-8 28 0" stroke="#1F1712" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M200 222v26q0 6 8 6" stroke="#000" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M182 262q18 14 36 0" stroke="#7A3B2E" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  if (index === 4) {
    return (
      <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="-100 60 600 330" style={{ display: 'block', width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="tg4" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E1ECE6" />
            <stop offset="1" stopColor="#96D3CC" />
          </linearGradient>
        </defs>
        <rect x="-400" width="1200" height="500" fill="url(#tg4)" />
        <circle cx="330" cy="70" r="120" fill="#fff" opacity=".08" />
        <circle cx="40" cy="440" r="140" fill="#fff" opacity=".06" />
        <path d="M60 500c6-96 60-142 140-142s134 46 140 142z" fill="#0A4A42" />
        <path d="M170 296h60v84c0 18-60 18-60 0z" fill="#9C6542" />
        <path d="M170 360l30 34 30-34 18 14-48 44-48-44z" fill="#fff" opacity=".9" />
        <ellipse cx="134" cy="226" rx="12" ry="18" fill="#9C6542" />
        <ellipse cx="266" cy="226" rx="12" ry="18" fill="#9C6542" />
        <ellipse cx="200" cy="222" rx="68" ry="88" fill="#9C6542" />
        <path d="M128 196c-6-62 30-104 72-104s80 40 72 104c-8-30-22-44-36-48-20 14-56 18-92 6-8 12-14 24-16 42z" fill="#3A3A3A" />
        <circle cx="174" cy="214" r="6" fill="#1B1B1F" />
        <circle cx="226" cy="214" r="6" fill="#1B1B1F" />
        <path d="M160 196q14-8 28 0M212 196q14-8 28 0" stroke="#3A3A3A" strokeWidth="5" fill="none" strokeLinecap="round" />
        <g fill="none" stroke="#1B1B1F" strokeWidth="4">
          <rect x="154" y="200" width="40" height="28" rx="8" />
          <rect x="206" y="200" width="40" height="28" rx="8" />
          <path d="M194 212h12" />
        </g>
        <path d="M200 222v26q0 6 8 6" stroke="#000" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M182 262q18 14 36 0" stroke="#7A3B2E" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  if (index === 5) {
    return (
      <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="-100 60 600 330" style={{ display: 'block', width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="tg5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3EDDC" />
            <stop offset="1" stopColor="#E3D3A2" />
          </linearGradient>
        </defs>
        <rect x="-400" width="1200" height="500" fill="url(#tg5)" />
        <circle cx="330" cy="70" r="120" fill="#fff" opacity=".08" />
        <circle cx="40" cy="440" r="140" fill="#fff" opacity=".06" />
        <path d="M60 500c6-96 60-142 140-142s134 46 140 142z" fill="#134E47" />
        <path d="M170 296h60v84c0 18-60 18-60 0z" fill="#C68B5E" />
        <path d="M170 360l30 34 30-34 18 14-48 44-48-44z" fill="#fff" opacity=".9" />
        <ellipse cx="134" cy="226" rx="12" ry="18" fill="#C68B5E" />
        <ellipse cx="266" cy="226" rx="12" ry="18" fill="#C68B5E" />
        <ellipse cx="200" cy="222" rx="68" ry="88" fill="#C68B5E" />
        <path d="M128 196c-6-62 30-104 72-104s80 40 72 104c-8-30-22-44-36-48-20 14-56 18-92 6-8 12-14 24-16 42z" fill="#1F1712" />
        <circle cx="174" cy="214" r="6" fill="#1B1B1F" />
        <circle cx="226" cy="214" r="6" fill="#1B1B1F" />
        <path d="M160 196q14-8 28 0M212 196q14-8 28 0" stroke="#1F1712" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M200 222v26q0 6 8 6" stroke="#000" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M182 262q18 14 36 0" stroke="#7A3B2E" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="-100 60 600 330" style={{ display: 'block', width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="tg6" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E1ECE6" />
          <stop offset="1" stopColor="#96D3CC" />
        </linearGradient>
      </defs>
      <rect x="-400" width="1200" height="500" fill="url(#tg6)" />
      <circle cx="330" cy="70" r="120" fill="#fff" opacity=".08" />
      <circle cx="40" cy="440" r="140" fill="#fff" opacity=".06" />
      <path d="M60 500c6-96 60-142 140-142s134 46 140 142z" fill="#0B3B36" />
      <path d="M170 296h60v84c0 18-60 18-60 0z" fill="#C08457" />
      <path d="M170 360l30 34 30-34 18 14-48 44-48-44z" fill="#fff" opacity=".9" />
      <ellipse cx="134" cy="226" rx="12" ry="18" fill="#C08457" />
      <ellipse cx="266" cy="226" rx="12" ry="18" fill="#C08457" />
      <ellipse cx="200" cy="222" rx="68" ry="88" fill="#C08457" />
      <path d="M130 190c-4-58 30-96 70-96s74 38 70 96c-6-26-18-38-30-42-18 10-52 12-82 2-10 10-24 22-28 40z" fill="#1F1712" />
      <path d="M136 222c2 58 30 92 64 92s62-34 64-92c-6 22-14 30-22 34-12-10-26-12-42-12s-30 2-42 12c-8-4-16-12-22-34z" fill="#1F1712" opacity=".92" />
      <circle cx="174" cy="214" r="6" fill="#1B1B1F" />
      <circle cx="226" cy="214" r="6" fill="#1B1B1F" />
      <path d="M160 196q14-8 28 0M212 196q14-8 28 0" stroke="#1F1712" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M200 222v26q0 6 8 6" stroke="#000" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M184 268q16 10 32 0" stroke="#fff" strokeOpacity=".75" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export default function HireTrainerDirectoryDesktop({
  query,
  onQuery,
  skill,
  onSkill,
  segment,
  onSegment,
  mode,
  onMode,
  lang,
  onLang,
  filtersOpen,
  onToggleFilters,
  onReset,
}: DirectoryProps) {
  const q = query.trim().toLowerCase()
  const filtered = trainerProfiles.filter((item) => {
    if (skill && !item.skills.includes(skill)) return false
    if (segment && !item.segments.includes(segment)) return false
    if (mode && !item.modes.includes(mode)) return false
    if (lang && !item.languages.includes(lang)) return false
    if (q) {
      const hay = `${item.role} ${item.cityAndExp} ${item.languagesText} ${item.blurredSkills.join(' ')}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  const hasFilters = Boolean(q || skill || segment || mode || lang)
  const isFiltering = useFilterSkeleton(`${q}|${skill}|${segment}|${mode}|${lang}`)
  const statusLabel = !hasFilters
    ? directoryCopy.allTrainersStatus
    : filtered.length === 0
      ? 'No trainers match these filters.'
      : filtered.length === 1
        ? '1 trainer'
        : `${filtered.length} trainers`

  return (
    <>
      <div className="tds tds-tr">
        <div style={wrap}>
          <div
            className="tdb trb"
            role="search"
            aria-label={directoryCopy.searchRegionLabel}
            style={{
              background: '#FFFFFF',
              borderRadius: 8,
              border: '1px solid rgba(10,61,55,0.12)',
              boxShadow: '0 8px 24px -18px rgba(6,38,34,0.14)',
            }}
          >
            <div className="tdr">
              <label className="tdc" htmlFor="trainer-q">
                <span className="tdl">{directoryCopy.searchLabel}</span>
                <span style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                  <MagnifyingGlass aria-hidden="true" size={19} weight="duotone" style={{ color: darkGold, flex: 'none' }} />
                  <input
                    id="trainer-q"
                    className="tdf"
                    placeholder={directoryCopy.searchPlaceholder}
                    type="text"
                    value={query}
                    onChange={(e) => onQuery(e.target.value)}
                    style={fieldStyle}
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => onQuery('')}
                      className="fare-clear-btn"
                      style={{
                        flex: 'none',
                        width: 22,
                        height: 22,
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
                      <X size={12} weight="bold" />
                    </button>
                  )}
                </span>
              </label>
              <button
                type="button"
                className="tdt"
                aria-controls="tdpanel"
                aria-expanded={filtersOpen}
                onClick={onToggleFilters}
                style={{
                  fontFamily: 'inherit',
                  fontWeight: 600,
                  fontSize: 16,
                  lineHeight: '24px',
                  color: green,
                  background: '#F4F0E5',
                  border: '1px solid rgba(10,61,55,0.08)',
                  borderRadius: 8,
                  padding: '9px 14px',
                  cursor: 'pointer',
                }}
              >
                <SlidersHorizontal aria-hidden="true" size={17} weight="duotone" />
                <span>{directoryCopy.filtersButton}</span>
              </button>
            </div>
            <div id="tdpanel" className={filtersOpen ? 'tdp open' : 'tdp'}>
              <div className="tdc">
                <label className="tdl" htmlFor="trainer-exp">{directoryCopy.skillLabel}</label>
                <SelectField id="trainer-exp" value={skill} options={skillOptions} onChange={onSkill} variant="inline" ariaLabel={directoryCopy.skillLabel} />
              </div>
              <div className="tdc">
                <label className="tdl" htmlFor="trainer-seg">{directoryCopy.segmentLabel}</label>
                <SelectField id="trainer-seg" value={segment} options={segmentOptions} onChange={onSegment} variant="inline" ariaLabel={directoryCopy.segmentLabel} />
              </div>
              <div className="tdc">
                <label className="tdl" htmlFor="trainer-mode">{directoryCopy.modeLabel}</label>
                <SelectField id="trainer-mode" value={mode} options={modeOptions} onChange={onMode} variant="inline" ariaLabel={directoryCopy.modeLabel} />
              </div>
              <div className="tdc">
                <label className="tdl" htmlFor="trainer-lang">{directoryCopy.languageLabel}</label>
                <SelectField id="trainer-lang" value={lang} options={languageOptions} onChange={onLang} variant="inline" ariaLabel={directoryCopy.languageLabel} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="trainers" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) clamp(56px, 5.6cqw, 80px)' }}>
        <div style={wrap}>
          <Reveal>
            <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>
              {directoryCopy.eyebrow}
            </p>
            <h2 style={h2}>{directoryCopy.title}</h2>
            <p style={{ margin: '12px 0 0', fontSize: 19.5, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>
              {directoryCopy.intro}
            </p>
          </Reveal>

          <div
            id="tdres"
            style={{
              marginTop: 22,
              minHeight: 44,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '4px 20px',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
              <p aria-live="polite" style={{ margin: 0, fontSize: 18, lineHeight: 1.4, fontWeight: 600, color: green }}>
                {statusLabel}
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={onReset}
                  style={{
                    border: '1px solid rgba(10,61,55,0.16)',
                    background: '#F4F0E5',
                    color: green,
                    borderRadius: 999,
                    padding: '4px 12px',
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
            <p className="tnw" style={{ margin: '0 0 0 auto', fontSize: 17.5, lineHeight: 1.4, color: grey }}>
              {directoryCopy.schedulePrompt}
              <a
                href={directoryCopy.scheduleHref}
                target="_blank"
                rel="noopener"
                style={{
                  display: 'inline-block',
                  padding: '9px 0',
                  fontWeight: 600,
                  color: darkGold,
                  textUnderlineOffset: 5,
                }}
              >
                {directoryCopy.scheduleLabel}
              </a>
            </p>
          </div>

          {isFiltering ? (
            <CardSkeletonGrid gridClassName="tdg" count={Math.min(6, Math.max(2, filtered.length || 3))} mediaHeight={210} />
          ) : (
            <ul className="tdg" style={{ margin: '14px 0 0', padding: 0, display: 'grid' }}>
              <AnimatePresence mode="popLayout">
                {filtered.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10, filter: 'blur(2px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.26, delay: Math.min(idx * 0.04, 0.18), ease: EASE }}
                    className="fare-card"
                  style={{
                    listStyle: 'none',
                    background: '#FFFFFF',
                    borderRadius: 8,
                    overflow: 'hidden',
                    border: '1px solid rgba(10,61,55,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div className="tav" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div className="tbl" aria-hidden="true" style={{ height: '100%', filter: 'blur(15px)', transform: 'scale(1.12)' }}>
                      <TrainerPortraitSvg index={item.portraitIndex} />
                    </div>
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        width: 56,
                        height: 56,
                        margin: '-28px 0 0 -28px',
                        borderRadius: '50%',
                        background: green,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: gold,
                      }}
                    >
                      <LockKey size={26} weight="duotone" />
                    </span>
                    {item.verified && (
                      <p
                        style={{
                          position: 'absolute',
                          left: 14,
                          bottom: 14,
                          margin: 0,
                          borderRadius: 999,
                          background: '#FFFFFF',
                          color: darkGold,
                          fontSize: 14.5,
                          lineHeight: 1.35,
                          fontWeight: 600,
                          padding: '5px 12px 5px 10px',
                          display: 'flex',
                          gap: 6,
                          alignItems: 'center',
                          boxShadow: '0 4px 12px -4px rgba(6,38,34,0.18)',
                        }}
                      >
                        <ShieldCheck aria-hidden="true" size={18} weight="duotone" />
                        <span>{directoryCopy.verifiedBadge}</span>
                      </p>
                    )}
                  </div>

                  <div style={{ padding: '22px 24px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <p
                      aria-hidden="true"
                      className="tbl"
                      style={{
                        margin: '0 0 8px',
                        fontSize: 24,
                        lineHeight: 1.2,
                        fontWeight: 600,
                        letterSpacing: tight,
                        color: green,
                        filter: 'blur(8px)',
                        userSelect: 'none',
                      }}
                    >
                      {item.blurredName}
                    </p>
                    <h3 style={h3Small}>{item.role}</h3>
                    <p style={{ margin: '6px 0 14px', fontSize: 16.5, lineHeight: 1.45, color: grey }}>
                      {item.cityAndExp}
                      <br />
                      {item.languagesText}
                    </p>
                    <div aria-hidden="true" className="tbl" style={{ filter: 'blur(6px)', userSelect: 'none', marginBottom: 18 }}>
                      <ul style={{ margin: 0, padding: 0 }}>
                        {item.blurredSkills.map((sk) => (
                          <li
                            key={sk}
                            style={{
                              listStyle: 'none',
                              borderTop: '1px solid rgba(11, 59, 54, 0.16)',
                              padding: '8px 0',
                              fontSize: 16.5,
                              lineHeight: 1.35,
                              fontWeight: 600,
                              color: green,
                            }}
                          >
                            {sk}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <SmartLink
                      aria-label={item.ctaAriaLabel}
                      href={directoryCopy.ctaHref}
                      className="fcl"
                      style={{
                        marginTop: 'auto',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        textAlign: 'center',
                        textDecoration: 'none',
                        borderRadius: 8,
                        fontSize: 16.5,
                        lineHeight: '24px',
                        fontWeight: 600,
                        padding: '12px 10px',
                        background: green,
                        color: '#FFFFFF',
                        transition: 'background-color 0.2s ease, transform 0.2s ease',
                      }}
                    >
                      <span>{directoryCopy.ctaLabel}</span>
                      <ArrowIcon size={15} />
                    </SmartLink>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>

            <li
              id="need"
              className="trq"
              style={{
                listStyle: 'none',
                background: sageMist,
                borderRadius: 8,
                padding: 'clamp(28px, 3.4cqw, 50px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                border: '1px solid rgba(10,61,55,0.12)',
              }}
            >
              <h3 style={h3}>{directoryCopy.missingCardTitle}</h3>
              <p style={{ margin: '10px 0 22px', fontSize: 18, lineHeight: 1.55, color: grey, maxWidth: 460 }}>
                {directoryCopy.missingCardBody}
              </p>
              <div style={{ alignSelf: 'flex-start' }}>
                <Button href={directoryCopy.missingCardHref} tone="dark" external>
                  {directoryCopy.missingCardCta}
                </Button>
              </div>
            </li>
            </ul>
          )}

          <p style={{ margin: '18px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>
            {directoryCopy.footnote}
          </p>
        </div>
      </section>
    </>
  )
}
