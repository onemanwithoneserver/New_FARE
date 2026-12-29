import { Home, Lock, MapPin, Search, ShieldCheck, SlidersHorizontal, Star } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { CardArt } from '../../../../shared/cardArt'
import { Reveal } from '../../../../shared/motion'
import { darkGold, EASE, gold, green, grey, h2, hairlineShadow, h3Small, ring, wrap } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { areaOptions, freelanceListings, listingsCopy, propOptions, searchCopy, workOptions, type ListingsProps } from './data'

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

  return (
    <>
      <div className="tds">
        <div style={wrap}>
          <div
            className="tdb"
            role="search"
            aria-label={searchCopy.regionLabel}
            style={{ background: '#FFFFFF', borderRadius: 18, boxShadow: `${ring(0.1)}, ${hairlineShadow}` }}
          >
            <div className="tdr">
              <label className="tdc" htmlFor="freelance-q">
                <span className="tdl">{searchCopy.searchLabel}</span>
                <span style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                  <Search aria-hidden="true" size={18} strokeWidth={2} style={{ color: darkGold, flex: 'none' }} />
                  <input
                    id="freelance-q"
                    className="tdf"
                    placeholder={searchCopy.searchPlaceholder}
                    type="text"
                    value={query}
                    onChange={(e) => onQuery(e.target.value)}
                    style={fieldStyle}
                  />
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
                  background: '#F6F2E9',
                  border: 0,
                  borderRadius: 10,
                  padding: '9px 14px',
                  cursor: 'pointer',
                }}
              >
                <SlidersHorizontal aria-hidden="true" size={15} strokeWidth={2} />
                <span>{searchCopy.filtersButton}</span>
              </button>
            </div>
            <div id="tdpanel" className={filtersOpen ? 'tdp open' : 'tdp'}>
              <label className="tdc" htmlFor="freelance-work">
                <span className="tdl">{searchCopy.workLabel}</span>
                <select id="freelance-work" className="tdf" value={work} onChange={(e) => onWork(e.target.value)} style={fieldStyle}>
                  <option value="">{searchCopy.workAll}</option>
                  {workOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
              <label className="tdc" htmlFor="freelance-area">
                <span className="tdl">{searchCopy.areaLabel}</span>
                <select id="freelance-area" className="tdf" value={area} onChange={(e) => onArea(e.target.value)} style={fieldStyle}>
                  <option value="">{searchCopy.areaAll}</option>
                  {areaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
              <label className="tdc" htmlFor="freelance-prop">
                <span className="tdl">{searchCopy.propLabel}</span>
                <select id="freelance-prop" className="tdf" value={prop} onChange={(e) => onProp(e.target.value)} style={fieldStyle}>
                  <option value="">{searchCopy.propAll}</option>
                  {propOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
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

          <ul className={isUnfiltered ? 'fg a' : 'fg'} style={{ margin: 'clamp(22px, 2.4cqw, 32px) 0 0', padding: 0, display: 'grid' }}>
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.li
                  key={item.title}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: EASE }}
                  className={item.featured && isUnfiltered ? 'fc f2 fare-card' : 'fc fare-card'}
                  style={{
                    listStyle: 'none',
                    background: '#FFFFFF',
                    borderRadius: 18,
                    overflow: 'hidden',
                    boxShadow: ring(0.1),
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
                          borderRadius: 10,
                          padding: '5px 11px 5px 9px',
                          fontSize: 14.5,
                          lineHeight: 1.4,
                          fontWeight: 600,
                        }}
                      >
                        <Star aria-hidden="true" size={14} fill={green} strokeWidth={2} />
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
                          borderRadius: 10,
                          padding: '6px 11px 6px 9px',
                          fontSize: 14.5,
                          lineHeight: 1.4,
                          fontWeight: 600,
                        }}
                      >
                        <MapPin aria-hidden="true" size={15} strokeWidth={2} style={{ color: darkGold, flex: 'none' }} />
                        <span>{item.area}</span>
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          gap: 6,
                          alignItems: 'center',
                          background: '#F6F2E9',
                          color: green,
                          borderRadius: 10,
                          padding: '6px 11px 6px 9px',
                          fontSize: 14.5,
                          lineHeight: 1.4,
                          fontWeight: 600,
                        }}
                      >
                        <Home aria-hidden="true" size={15} strokeWidth={2} style={{ color: darkGold, flex: 'none' }} />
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
                        borderRadius: 11,
                        padding: '11px 16px',
                        fontSize: 16.5,
                        lineHeight: '24px',
                        fontWeight: 600,
                      }}
                    >
                      <Lock aria-hidden="true" size={17} strokeWidth={2} style={{ color: gold, flex: 'none' }} />
                      <span>{listingsCopy.applyLabel}</span>
                    </a>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div style={{ marginTop: 26, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <IconBadge size={38} radius={10} background="#FAF3DD" color={darkGold} borderColor="rgba(138,102,32,0.16)">
              <ShieldCheck size={19} strokeWidth={1.9} />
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
