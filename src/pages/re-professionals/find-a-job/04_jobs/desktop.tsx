import { LockKey, MapPin, ShieldCheck } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { InfoPopover, InfoTooltip } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { JobSkeletonList } from '../../../../shared/ProgressiveMedia'
import { useFilterSkeleton } from '../../../../shared/useFilterSkeleton'
import { darkGold, EASE, green, grey, h2, lead, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { departments, jobListings, jobsSection, type JobsProps } from './data'

export default function FindAJobListingsDesktop({ department, onDepartment }: JobsProps) {
  const filtered = department === 'All jobs' ? jobListings : jobListings.filter((job) => job.department === department)
  const isFiltering = useFilterSkeleton(department)

  return (
    <section id="jobs" style={{ ...sectionStyle, scrollMarginTop: 12 }}>
      <div style={wrap}>
        <Reveal>
          <div className="jhd" style={{ display: 'grid', alignItems: 'end' }}>
            <div>
              <h2 style={h2}>{jobsSection.title}</h2>
              <p style={lead}>{jobsSection.intro}</p>
            </div>
          </div>

          <div role="group" aria-label={jobsSection.filterLabel} style={{ marginTop: 'clamp(24px, 2.6cqw, 34px)', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {departments.map((dept) => {
              const active = department === dept
              return (
                <button
                  key={dept}
                  type="button"
                  className="jch"
                  aria-pressed={active}
                  onClick={() => onDepartment(dept)}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    font: 'inherit',
                    cursor: 'pointer',
                    border: 0,
                    borderRadius: 8,
                    minHeight: 44,
                    padding: '9px 18px',
                    fontSize: 16.5,
                    lineHeight: '24px',
                    fontWeight: 600,
                    color: active ? '#FFFFFF' : green,
                    background: '#ECE5D3',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="job-dept-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 8,
                        background: green,
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{dept}</span>
                </button>
              )
            })}
          </div>

          <div style={{ marginTop: 14, background: '#FFFFFF', borderRadius: 8, overflow: 'hidden' }}>
            {isFiltering ? (
              <JobSkeletonList count={Math.min(4, Math.max(2, filtered.length || 3))} />
            ) : (
              <ul className="jls" style={{ margin: 0, padding: 0 }}>
                <AnimatePresence mode="popLayout">
                  {filtered.map((job, idx) => (
                    <motion.li
                      key={job.role}
                      layout
                      initial={{ opacity: 0, y: 8, filter: 'blur(2px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, delay: Math.min(idx * 0.035, 0.16), ease: EASE }}
                      className="jrw"
                      style={{ listStyle: 'none', display: 'grid', alignItems: 'center', borderTop: '1px solid rgba(10,61,55,0.09)' }}
                    >
                    <div>
                      <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: green }}>{job.role}</h3>
                      <p className="jco" aria-hidden="true" style={{ margin: '4px 0 0', fontSize: 16.5, lineHeight: 1.4, color: grey, filter: 'blur(5px)', userSelect: 'none', width: 'fit-content' }}>
                        {job.companyPlaceholder}
                      </p>
                    </div>
                    <p style={{ margin: 0, fontSize: 17.5, lineHeight: 1.4, fontWeight: 600, color: green, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <MapPin aria-hidden="true" size={18} weight="duotone" style={{ color: darkGold, flex: 'none' }} />
                      <span>{job.location}</span>
                    </p>
                    <p style={{ margin: 0, fontSize: 17.5, lineHeight: 1.4, color: grey }}>{job.experience}</p>
                    <a
                      className="japply"
                      aria-label={`${jobsSection.applyLabel} for ${job.role}, ${job.location}`}
                      href={jobsSection.loginHref}
                      style={{
                        display: 'inline-flex',
                        gap: 8,
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none',
                        background: '#F4F0E5',
                        color: green,
                        borderRadius: 8,
                        padding: '10px 16px',
                        fontSize: 16.5,
                        lineHeight: '24px',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <LockKey aria-hidden="true" size={18} weight="duotone" style={{ color: darkGold, flex: 'none' }} />
                      <span>{jobsSection.applyLabel}</span>
                    </a>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>

          <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: '12px 18px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <IconBadge size={38} radius={8} background="#FBF3DB" color={darkGold}>
                <ShieldCheck size={20} weight="duotone" />
              </IconBadge>
              <strong style={{ fontSize: 17.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                {jobsSection.verifiedBold}
              </strong>
              <InfoPopover label="Verification details" title={jobsSection.verifiedBold}>
                <p style={{ margin: 0 }}>{jobsSection.verifiedText.trim()}</p>
              </InfoPopover>
            </div>
            <InfoTooltip content="Log in to unlock verified company names and apply directly.">
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: grey,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: '#F4F0E5',
                  cursor: 'pointer',
                }}
              >
                {jobsSection.note}
              </span>
            </InfoTooltip>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
