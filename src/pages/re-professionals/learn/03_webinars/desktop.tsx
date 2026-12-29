import { Briefcase, GraduationCap, LayoutGrid, Network, TrendingUp } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, h2, lead, ring, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { webinarGroups, webinarsCopy } from './data'

const categoryIcons = [LayoutGrid, Network, Briefcase, GraduationCap, TrendingUp]

export default function LearnWebinarsDesktop() {
  return (
    <section id="webinars" style={{ ...sectionStyle, scrollMarginTop: 12 }}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{webinarsCopy.title}</h2>
          <p style={lead}>{webinarsCopy.intro}</p>
        </Reveal>
        <ul className="wbg" style={{ margin: 'clamp(24px, 2.4cqw, 34px) 0 0', padding: 0, display: 'grid' }}>
          {webinarGroups.map((group, idx) => {
            const CatIcon = categoryIcons[idx] ?? LayoutGrid
            return (
              <li
                key={group.category}
                className="wbc fare-card"
                style={{
                  listStyle: 'none',
                  boxSizing: 'border-box',
                  background: '#FFFFFF',
                  borderRadius: 18,
                  boxShadow: ring(0.1),
                  padding: 'clamp(22px, 2.2cqw, 32px)',
                }}
              >
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <IconBadge size={36} radius={10} background="#FAF3DD" color={darkGold} borderColor="rgba(138,102,32,0.16)">
                    <CatIcon size={18} strokeWidth={1.9} />
                  </IconBadge>
                  <h3 style={{ margin: 0, fontSize: 18.5, lineHeight: 1.3, fontWeight: 600, letterSpacing: tight, color: darkGold }}>
                    {group.category}
                  </h3>
                </div>
                <div className="wb2" style={{ marginTop: 18, display: 'grid' }}>
                  {group.items.map((item) => (
                    <div key={item.title} style={{ display: 'flex', flexDirection: 'column' }}>
                      <p style={{ margin: 0, fontSize: 20.5, lineHeight: 1.36, fontWeight: 600, letterSpacing: tight, color: green, textWrap: 'pretty' }}>
                        {item.title}
                      </p>
                      <p style={{ margin: '8px 0 18px', fontSize: 16.5, lineHeight: 1.56, color: grey, textWrap: 'pretty' }}>{item.description}</p>
                      <a
                        className="fcl fare-link"
                        aria-label={`Register, ${item.title}`}
                        href={webinarsCopy.registerHref}
                        style={{
                          marginTop: 'auto',
                          alignSelf: 'flex-start',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          textDecoration: 'none',
                          background: green,
                          color: '#FFFFFF',
                          borderRadius: 10,
                          padding: '10px 22px',
                          fontSize: 16.5,
                          lineHeight: '24px',
                          fontWeight: 600,
                        }}
                      >
                        <span>{webinarsCopy.registerLabel}</span>
                        <ArrowIcon size={15} />
                      </a>
                    </div>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
