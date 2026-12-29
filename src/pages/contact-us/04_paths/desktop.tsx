import { Building2, GraduationCap, Map, UserCheck } from 'lucide-react'
import { Reveal } from '../../../shared/motion'
import { SmartLink } from '../../../shared/SmartLink'
import { darkGold, green, h2, h3Small, lead, ring, sectionStyle, wrap } from '../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../shared/ui'
import { pathGroups, pathsCopy } from './data'

const groupIcons = [UserCheck, Building2, Map, GraduationCap]

export default function ContactPathsDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{pathsCopy.title}</h2>
          <p style={lead}>{pathsCopy.intro}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="cg4" style={{ margin: 'clamp(26px, 2.8cqw, 40px) 0 0', display: 'grid' }}>
            {pathGroups.map((group, idx) => {
              const GroupIcon = groupIcons[idx] ?? UserCheck
              return (
                <div
                  key={group.title}
                  className="fare-card"
                  style={{
                    background: group.background,
                    borderRadius: 18,
                    padding: 'clamp(22px, 2.2cqw, 30px)',
                    boxShadow: ring(0.09),
                  }}
                >
                  <IconBadge
                    size={36}
                    radius={10}
                    background="#FFFFFF"
                    color={idx === 1 || idx === 2 ? green : darkGold}
                    borderColor="rgba(11,59,54,0.1)"
                    style={{ marginBottom: 14 }}
                  >
                    <GroupIcon size={17} strokeWidth={1.9} />
                  </IconBadge>
                  <h3 style={h3Small}>{group.title}</h3>
                  <ul style={{ margin: '14px 0 0', padding: 0 }}>
                    {group.links.map((item) => (
                      <li key={item.label} style={{ listStyle: 'none', borderTop: '1px solid rgba(11,59,54,0.2)' }}>
                        <SmartLink
                          className="cpl"
                          href={item.href}
                          style={{
                            display: 'flex',
                            gap: 12,
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            minHeight: 46,
                            boxSizing: 'border-box',
                            padding: '10px 0',
                            color: green,
                            textDecoration: 'none',
                            fontSize: 17.5,
                            lineHeight: 1.35,
                            fontWeight: 600,
                          }}
                        >
                          <span>{item.label}</span>
                          <ArrowIcon size={16} />
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
