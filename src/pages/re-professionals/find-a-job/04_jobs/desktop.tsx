import { LockKey, MapPin, ShieldCheck } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { InfoPopover, InfoTooltip } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { JobSkeletonList } from '../../../../shared/ProgressiveMedia'
import { useFilterSkeleton } from '../../../../shared/useFilterSkeleton'
import { darkGold, EASE } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { departments, jobListings, jobsSection, type JobsProps } from './data'

export default function FindAJobListingsDesktop({ department, onDepartment }: JobsProps) {
  const filtered = department === 'All jobs' ? jobListings : jobListings.filter((job) => job.department === department)
  const isFiltering = useFilterSkeleton(department)

  return (
    <section id="jobs" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 scroll-mt-[12px]">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="jhd grid items-end">
            <div>
              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{jobsSection.title}</h2>
              <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{jobsSection.intro}</p>
            </div>
          </div>

          <div role="group" aria-label={jobsSection.filterLabel} className="mt-[clamp(24px,2.6cqw,34px)] flex flex-wrap gap-[8px]">
            {departments.map((dept) => {
              const active = department === dept
              return (
                <button
                  key={dept}
                  type="button"
                  className={`jch relative overflow-hidden [font:inherit] cursor-pointer border-0 rounded-[8px] min-h-[44px] py-[9px] px-[18px] text-[16.5px] leading-[24px] font-semibold bg-[#ECE5D3] ${(active) ? "text-[#FFFFFF]" : "text-[#0A3D37]"}`}
                  aria-pressed={active}
                  onClick={() => onDepartment(dept)}
                >
                  {active && (
                    <motion.span
                      layoutId="job-dept-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[8px] bg-[#0A3D37] z-0"
                    />
                  )}
                  <span className="relative z-[1]">{dept}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-[14px] bg-[#FFFFFF] rounded-[8px] overflow-hidden">
            {isFiltering ? (
              <JobSkeletonList count={Math.min(4, Math.max(2, filtered.length || 3))} />
            ) : (
              <ul className="jls m-0 p-0">
                <AnimatePresence mode="popLayout">
                  {filtered.map((job, idx) => (
                    <motion.li
                      key={job.role}
                      layout
                      initial={{ opacity: 0, y: 8, filter: 'blur(2px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, delay: Math.min(idx * 0.035, 0.16), ease: EASE }}
                      className="jrw list-none grid items-center [border-top:1px_solid_rgba(10,61,55,0.09)]"
                    >
                    <div>
                      <h3 className="m-0 text-[20px] leading-[1.28] font-semibold tracking-[-0.018em] text-[#0A3D37]">{job.role}</h3>
                      <p className="jco mt-[4px] mx-0 mb-0 text-[16.5px] leading-[1.4] text-[#3F484A] [filter:blur(5px)] select-none w-fit" aria-hidden="true">
                        {job.companyPlaceholder}
                      </p>
                    </div>
                    <p className="m-0 text-[17.5px] leading-[1.4] font-semibold text-[#0A3D37] inline-flex items-center gap-[6px]">
                      <MapPin aria-hidden="true" size={18} weight="duotone" className="text-[#966E1B] flex-none" />
                      <span>{job.location}</span>
                    </p>
                    <p className="m-0 text-[17.5px] leading-[1.4] text-[#3F484A]">{job.experience}</p>
                    <a
                      className="japply inline-flex gap-[8px] items-center justify-center no-underline bg-[#F4F0E5] text-[#0A3D37] rounded-[8px] py-[10px] px-[16px] text-[16.5px] leading-[24px] font-semibold whitespace-nowrap"
                      aria-label={`${jobsSection.applyLabel} for ${job.role}, ${job.location}`}
                      href={jobsSection.loginHref}
                    >
                      <LockKey aria-hidden="true" size={18} weight="duotone" className="text-[#966E1B] flex-none" />
                      <span>{jobsSection.applyLabel}</span>
                    </a>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>

          <div className="mt-[18px] flex flex-wrap gap-y-[12px] gap-x-[18px] items-center justify-between">
            <div className="flex gap-[12px] items-center flex-wrap">
              <IconBadge size={38} radius={8} background="#FBF3DB" color={darkGold}>
                <ShieldCheck size={20} weight="duotone" />
              </IconBadge>
              <strong className="text-[17.5px] leading-[1.4] font-semibold text-[#0A3D37]">
                {jobsSection.verifiedBold}
              </strong>
              <InfoPopover label="Verification details" title={jobsSection.verifiedBold}>
                <p className="m-0">{jobsSection.verifiedText.trim()}</p>
              </InfoPopover>
            </div>
            <InfoTooltip content="Log in to unlock verified company names and apply directly.">
              <span
                className="text-[14px] font-semibold text-[#3F484A] py-[4px] px-[10px] rounded-full bg-[#F4F0E5] cursor-pointer"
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
