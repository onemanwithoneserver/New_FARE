import { Lock, MapPin, ShieldCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, EASE, green, grey, h2, lead, ring, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { departments, jobListings, jobsSection, type JobsProps } from './data'

export default function FindAJobListingsDesktop({ department, onDepartment }: JobsProps) {
  const filtered = department === 'All jobs' ? jobListings : jobListings.filter((job) => job.department === department)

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
                    font: 'inherit',
                    cursor: 'pointer',
                    border: 0,
                    borderRadius: 10,
                    minHeight: 44,
                    padding: '9px 18px',
                    fontSize: 16.5,
                    lineHeight: '24px',
                    fontWeight: 600,
                    color: active ? '#FFFFFF' : green,
                    background: active ? green : '#ECE5D3',
                  }}
                >
                  {dept}
                </button>
              )
            })}
          </div>

          <div style={{ marginTop: 14, background: '#FFFFFF', borderRadius: 18, boxShadow: ring(0.1), overflow: 'hidden' }}>
            <ul className="jls" style={{ margin: 0, padding: 0 }}>
              <AnimatePresence mode="popLayout">
                {filtered.map((job) => (
                  <motion.li
                    key={job.role}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="jrw"
                    style={{ listStyle: 'none', display: 'grid', alignItems: 'center', borderTop: '1px solid rgba(11,59,54,0.14)' }}
                  >
                    <div>
                      <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: green }}>{job.role}</h3>
                      <p className="jco" aria-hidden="true" style={{ margin: '4px 0 0', fontSize: 16.5, lineHeight: 1.4, color: grey, filter: 'blur(5px)', userSelect: 'none', width: 'fit-content' }}>
                        {job.companyPlaceholder}
                      </p>
                    </div>
                    <p style={{ margin: 0, fontSize: 17.5, lineHeight: 1.4, fontWeight: 600, color: green, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <MapPin aria-hidden="true" size={16} strokeWidth={2} style={{ color: darkGold, flex: 'none' }} />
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
                        background: '#F6F2E9',
                        color: green,
                        borderRadius: 10,
                        padding: '10px 16px',
                        fontSize: 16.5,
                        lineHeight: '24px',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <Lock aria-hidden="true" size={17} strokeWidth={2} style={{ color: darkGold, flex: 'none' }} />
                      <span>{jobsSection.applyLabel}</span>
                    </a>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{jobsSection.note}</p>

          <div style={{ marginTop: 22, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <IconBadge size={38} radius={10} background="#FAF3DD" color={darkGold} borderColor="rgba(138,102,32,0.16)">
              <ShieldCheck size={19} strokeWidth={1.9} />
            </IconBadge>
            <p style={{ margin: '2px 0 0', fontSize: 17.5, lineHeight: 1.55, color: grey }}>
              <strong style={{ fontWeight: 600, color: green }}>{jobsSection.verifiedBold}</strong>
              {jobsSection.verifiedText}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
