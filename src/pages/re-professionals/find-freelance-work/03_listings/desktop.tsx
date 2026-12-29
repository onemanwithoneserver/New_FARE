import { Buildings, LockKey, MagnifyingGlass, MapPin, ShieldCheck, SlidersHorizontal, Star, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { CardArt } from '../../../../shared/cardArt'
import { Reveal } from '../../../../shared/motion'
import { CardSkeletonGrid } from '../../../../shared/ProgressiveMedia'
import { useFilterSkeleton } from '../../../../shared/useFilterSkeleton'
import { SelectField } from '../../../../shared/SelectField'
import { darkGold, EASE } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { areaOptions, freelanceListings, listingsCopy, propOptions, searchCopy, workOptions, type ListingsProps } from './data'

const workSelectOptions = [{ value: '', label: searchCopy.workAll }, ...workOptions.map((opt) => ({ value: opt, label: opt }))]
const areaSelectOptions = [{ value: '', label: searchCopy.areaAll }, ...areaOptions.map((opt) => ({ value: opt, label: opt }))]
const propSelectOptions = [{ value: '', label: searchCopy.propAll }, ...propOptions.map((opt) => ({ value: opt, label: opt }))]


export default function FreelanceListingsDesktop({
  query,
  onQuery,
  work,
  onWork,
  area,
  onArea,
  prop,
  onProp,
  filtersOpen,
  onToggleFilters,
}: ListingsProps) {
  const q = query.trim().toLowerCase()
  const filtered = freelanceListings.filter((item) => {
    if (work && item.work !== work) return false
    if (area && item.area !== area) return false
    if (prop && item.propertyType !== prop) return false
    if (q) {
      const hay = `${item.title} ${item.area} ${item.propertyType} ${item.work}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  const isUnfiltered = !q && !work && !area && !prop
  const isFiltering = useFilterSkeleton(`${q}|${work}|${area}|${prop}`)

  return (
    <>
      <div className="tds">
        <div className="max-w-[1296px] my-0 mx-auto box-border">
          <div
            className="tdb bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.12)] shadow-[0_8px_24px_-18px_rgba(6,38,34,0.14)]"
            role="search"
            aria-label={searchCopy.regionLabel}
          >
            <div className="tdr">
              <label className="tdc" htmlFor="freelance-q">
                <span className="tdl">{searchCopy.searchLabel}</span>
                <span className="flex gap-[9px] items-center">
                  <MagnifyingGlass aria-hidden="true" size={19} weight="duotone" className="text-[#966E1B] flex-none" />
                  <input
                    id="freelance-q"
                    className="tdf block w-full box-border [font-family:inherit] font-semibold text-[16.5px] leading-[1.4] text-[#0A3D37] bg-none border-0 py-[2px] px-0 min-h-[28px]"
                    placeholder={searchCopy.searchPlaceholder}
                    type="text"
                    value={query}
                    onChange={(e) => onQuery(e.target.value)}
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => onQuery('')}
                      className="fare-clear-btn flex-none w-[22px] h-[22px] rounded-full border-0 bg-[#F4F0E5] text-[#0A3D37] inline-flex items-center justify-center cursor-pointer"
                    >
                      <X size={12} weight="bold" />
                    </button>
                  )}
                </span>
              </label>
              <button
                type="button"
                className="tdt [font-family:inherit] font-semibold text-[16px] leading-[24px] text-[#0A3D37] bg-[#F4F0E5] [border:1px_solid_rgba(10,61,55,0.08)] rounded-[8px] py-[9px] px-[14px] cursor-pointer"
                aria-controls="tdpanel"
                aria-expanded={filtersOpen}
                onClick={onToggleFilters}
              >
                <SlidersHorizontal aria-hidden="true" size={17} weight="duotone" />
                <span>{searchCopy.filtersButton}</span>
              </button>
            </div>
            <div id="tdpanel" className={filtersOpen ? 'tdp open' : 'tdp'}>
              <div className="tdc">
                <label className="tdl" htmlFor="freelance-work">{searchCopy.workLabel}</label>
                <SelectField id="freelance-work" value={work} options={workSelectOptions} onChange={onWork} variant="inline" ariaLabel={searchCopy.workLabel} />
              </div>
              <div className="tdc">
                <label className="tdl" htmlFor="freelance-area">{searchCopy.areaLabel}</label>
                <SelectField id="freelance-area" value={area} options={areaSelectOptions} onChange={onArea} variant="inline" ariaLabel={searchCopy.areaLabel} />
              </div>
              <div className="tdc">
                <label className="tdl" htmlFor="freelance-prop">{searchCopy.propLabel}</label>
                <SelectField id="freelance-prop" value={prop} options={propSelectOptions} onChange={onProp} variant="inline" ariaLabel={searchCopy.propLabel} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="tdres" className="pt-[clamp(34px,3.6cqw,52px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
        <div className="max-w-[1296px] my-0 mx-auto box-border">
          <Reveal>
            <div className="jhd grid items-end">
              <div>
                <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{listingsCopy.title}</h2>
                <p role="status" className="mt-[8px] mx-0 mb-0 text-[19.5px] leading-[1.55] text-[#3F484A]">
                  {listingsCopy.status}
                </p>
              </div>
            </div>
          </Reveal>

          {isFiltering ? (
            <CardSkeletonGrid
              gridClassName={isUnfiltered ? 'fg a' : 'fg'}
              count={Math.min(6, Math.max(2, filtered.length || 3))}
              mediaHeight={174}
            />
          ) : (
            <ul className={`${isUnfiltered ? 'fg a' : 'fg'} mt-[clamp(22px,2.4cqw,32px)] mx-0 mb-0 p-0 grid`}>
              <AnimatePresence mode="popLayout">
                {filtered.map((item, idx) => (
                  <motion.li
                    key={item.title}
                    layout
                    initial={{ opacity: 0, y: 10, filter: 'blur(2px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.18), ease: EASE }}
                    className={`${item.featured && isUnfiltered ? 'fc f2 fare-card' : 'fc fare-card'} list-none bg-[#FFFFFF] rounded-[8px] overflow-hidden`}
                >
                  <div className="fca relative overflow-hidden">
                    <CardArt kind={item.art} />
                    {item.featured && (
                      <span
                        className="absolute left-[14px] top-[14px] inline-flex gap-[6px] items-center bg-[#F3E3B0] text-[#0A3D37] rounded-[8px] pt-[5px] pr-[11px] pb-[5px] pl-[9px] text-[14.5px] leading-[1.4] font-semibold"
                      >
                        <Star aria-hidden="true" size={14} weight="fill" />
                        <span>{listingsCopy.featuredLabel}</span>
                      </span>
                    )}
                  </div>
                  <div className="fcb flex flex-col">
                    <p aria-hidden="true" className="m-0 text-[16.5px] leading-[1.4] text-[#3F484A] [filter:blur(5px)] select-none w-fit">
                      {item.companyPlaceholder}
                    </p>
                    <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22] mt-[4px]">{item.title}</h3>
                    <p className="mt-[12px] mx-0 mb-[18px] flex flex-wrap gap-[8px]">
                      <span
                        className="inline-flex gap-[6px] items-center bg-[#D3E6E1] text-[#0A3D37] rounded-[8px] pt-[6px] pr-[11px] pb-[6px] pl-[9px] text-[14.5px] leading-[1.4] font-semibold"
                      >
                        <MapPin aria-hidden="true" size={16} weight="duotone" className="text-[#966E1B] flex-none" />
                        <span>{item.area}</span>
                      </span>
                      <span
                        className="inline-flex gap-[6px] items-center bg-[#F4F0E5] text-[#0A3D37] rounded-[8px] pt-[6px] pr-[11px] pb-[6px] pl-[9px] text-[14.5px] leading-[1.4] font-semibold"
                      >
                        <Buildings aria-hidden="true" size={16} weight="duotone" className="text-[#966E1B] flex-none" />
                        <span>{item.propertyType}</span>
                      </span>
                    </p>
                    <a
                      className="fcl mt-auto flex gap-[8px] items-center justify-center no-underline bg-[#0A3D37] text-[#FFFFFF] rounded-[8px] py-[11px] px-[16px] text-[16.5px] leading-[24px] font-semibold"
                      aria-label={`${listingsCopy.applyLabel} for ${item.title}, ${item.area}`}
                      href={listingsCopy.loginHref}
                    >
                      <LockKey aria-hidden="true" size={18} weight="duotone" className="text-[#E6C258] flex-none" />
                      <span>{listingsCopy.applyLabel}</span>
                    </a>
                  </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}

          <div className="mt-[26px] flex gap-[14px] items-start">
            <IconBadge size={38} radius={8} background="#FBF3DB" color={darkGold}>
              <ShieldCheck size={20} weight="duotone" />
            </IconBadge>
            <p className="mt-[2px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#3F484A]">
              <strong className="font-semibold text-[#0A3D37]">{listingsCopy.verifiedBold}</strong>
              {listingsCopy.verifiedText}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
