import { Buildings, LockKey, MagnifyingGlass, MapPin, ShieldCheck, SlidersHorizontal, Star, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { CardArt } from '../../../../shared/cardArt'
import { Reveal } from '../../../../shared/motion'
import { CardSkeletonGrid } from '../../../../shared/ProgressiveMedia'
import { useFilterSkeleton } from '../../../../shared/useFilterSkeleton'
import { SelectField } from '../../../../shared/SelectField'
import { darkGold, EASE, gold, green, grey, h2, h3Small, wrap } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { areaOptions, freelanceListings, listingsCopy, propOptions, searchCopy, workOptions, type ListingsProps } from './data'

const workSelectOptions = [{ value: '', label: searchCopy.workAll }, ...workOptions.map((opt) => ({ value: opt, label: opt }))]
const areaSelectOptions = [{ value: '', label: searchCopy.areaAll }, ...areaOptions.map((opt) => ({ value: opt, label: opt }))]
const propSelectOptions = [{ value: '', label: searchCopy.propAll }, ...propOptions.map((opt) => ({ value: opt, label: opt }))]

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
        <div style={wrap}>
          <div
            className="tdb"
            role="search"
            aria-label={searchCopy.regionLabel}
            style={{
              background: '#FFFFFF',
              borderRadius: 8,
              border: '1px solid rgba(10,61,55,0.12)',
              boxShadow: '0 8px 24px -18px rgba(6,38,34,0.14)',
            }}
          >
            <div className="tdr">
              <label className="tdc" htmlFor="freelance-q">
                <span className="tdl">{searchCopy.searchLabel}</span>
                <span style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                  <MagnifyingGlass aria-hidden="true" size={19} weight="duotone" style={{ color: darkGold, flex: 'none' }} />
                  <input
                    id="freelance-q"
                    className="tdf"
                    placeholder={searchCopy.searchPlaceholder}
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

      <section id="tdres" style={{ padding: 'clamp(34px, 3.6cqw, 52px) clamp(20px, 3.4cqw, 48px) 0' }}>
        <div style={wrap}>
          <Reveal>
            <div className="jhd" style={{ display: 'grid', alignItems: 'end' }}>
              <div>
                <h2 style={h2}>{listingsCopy.title}</h2>
                <p role="status" style={{ margin: '8px 0 0', fontSize: 19.5, lineHeight: 1.55, color: grey }}>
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
            <ul className={isUnfiltered ? 'fg a' : 'fg'} style={{ margin: 'clamp(22px, 2.4cqw, 32px) 0 0', padding: 0, display: 'grid' }}>
              <AnimatePresence mode="popLayout">
                {filtered.map((item, idx) => (
                  <motion.li
                    key={item.title}
                    layout
                    initial={{ opacity: 0, y: 10, filter: 'blur(2px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.18), ease: EASE }}
                    className={item.featured && isUnfiltered ? 'fc f2 fare-card' : 'fc fare-card'}
                  style={{
                    listStyle: 'none',
                    background: '#FFFFFF',
                    borderRadius: 8,
                    overflow: 'hidden',
                                      }}
                >
                  <div className="fca" style={{ position: 'relative', overflow: 'hidden' }}>
                    <CardArt kind={item.art} />
                    {item.featured && (
                      <span
                        style={{
                          position: 'absolute',
                          left: 14,
                          top: 14,
                          display: 'inline-flex',
                          gap: 6,
                          alignItems: 'center',
                          background: '#F3E3B0',
                          color: green,
                          borderRadius: 8,
                          padding: '5px 11px 5px 9px',
                          fontSize: 14.5,
                          lineHeight: 1.4,
                          fontWeight: 600,
                        }}
                      >
                        <Star aria-hidden="true" size={14} weight="fill" />
                        <span>{listingsCopy.featuredLabel}</span>
                      </span>
                    )}
                  </div>
                  <div className="fcb" style={{ display: 'flex', flexDirection: 'column' }}>
                    <p aria-hidden="true" style={{ margin: 0, fontSize: 16.5, lineHeight: 1.4, color: grey, filter: 'blur(5px)', userSelect: 'none', width: 'fit-content' }}>
                      {item.companyPlaceholder}
                    </p>
                    <h3 style={{ ...h3Small, marginTop: 4 }}>{item.title}</h3>
                    <p style={{ margin: '12px 0 18px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          gap: 6,
                          alignItems: 'center',
                          background: '#D3E6E1',
                          color: green,
                          borderRadius: 8,
                          padding: '6px 11px 6px 9px',
                          fontSize: 14.5,
                          lineHeight: 1.4,
                          fontWeight: 600,
                        }}
                      >
                        <MapPin aria-hidden="true" size={16} weight="duotone" style={{ color: darkGold, flex: 'none' }} />
                        <span>{item.area}</span>
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          gap: 6,
                          alignItems: 'center',
                          background: '#F4F0E5',
                          color: green,
                          borderRadius: 8,
                          padding: '6px 11px 6px 9px',
                          fontSize: 14.5,
                          lineHeight: 1.4,
                          fontWeight: 600,
                        }}
                      >
                        <Buildings aria-hidden="true" size={16} weight="duotone" style={{ color: darkGold, flex: 'none' }} />
                        <span>{item.propertyType}</span>
                      </span>
                    </p>
                    <a
                      className="fcl"
                      aria-label={`${listingsCopy.applyLabel} for ${item.title}, ${item.area}`}
                      href={listingsCopy.loginHref}
                      style={{
                        marginTop: 'auto',
                        display: 'flex',
                        gap: 8,
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none',
                        background: green,
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '11px 16px',
                        fontSize: 16.5,
                        lineHeight: '24px',
                        fontWeight: 600,
                      }}
                    >
                      <LockKey aria-hidden="true" size={18} weight="duotone" style={{ color: gold, flex: 'none' }} />
                      <span>{listingsCopy.applyLabel}</span>
                    </a>
                  </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}

          <div style={{ marginTop: 26, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <IconBadge size={38} radius={8} background="#FBF3DB" color={darkGold}>
              <ShieldCheck size={20} weight="duotone" />
            </IconBadge>
            <p style={{ margin: '2px 0 0', fontSize: 17.5, lineHeight: 1.55, color: grey }}>
              <strong style={{ fontWeight: 600, color: green }}>{listingsCopy.verifiedBold}</strong>
              {listingsCopy.verifiedText}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
