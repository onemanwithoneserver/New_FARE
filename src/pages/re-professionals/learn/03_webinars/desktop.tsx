import { Briefcase, GraduationCap, ShareNetwork, SquaresFour, TrendUp } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, h2, lead, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { webinarGroups, webinarsCopy } from './data'

const categoryIcons = [SquaresFour, ShareNetwork, Briefcase, GraduationCap, TrendUp]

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
            const CatIcon = categoryIcons[idx] ?? SquaresFour
            return (
              <li
                key={group.category}
                className="wbc fare-card"
                style={{
                  listStyle: 'none',
                  boxSizing: 'border-box',
                  background: '#FFFFFF',
                  borderRadius: 8,
                  boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                  padding: 'clamp(22px, 2.2cqw, 32px)',
                }}
              >
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <IconBadge size={38} radius={8} background="#FBF3DB" color={darkGold}>
                    <CatIcon size={19} weight="duotone" />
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
                          borderRadius: 8,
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
