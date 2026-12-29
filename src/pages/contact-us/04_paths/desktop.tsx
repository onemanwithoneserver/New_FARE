import { Buildings, ChalkboardTeacher, MapTrifold, UserCircleCheck } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { SmartLink } from '../../../shared/SmartLink'
import { darkGold, green, h2, h3Small, lead, sectionStyle, wrap } from '../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../shared/ui'
import { pathGroups, pathsCopy } from './data'

const groupIcons = [UserCircleCheck, Buildings, MapTrifold, ChalkboardTeacher]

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
              const GroupIcon = groupIcons[idx] ?? UserCircleCheck
              return (
                <SpotlightCard
                  key={group.title}
                  className="fare-card"
                  spotlightColor={idx === 1 || idx === 2 ? 'rgba(27,118,107,0.14)' : 'rgba(230,194,88,0.18)'}
                  style={{
                    background: group.background,
                    borderRadius: 8,
                    padding: 'clamp(22px, 2.2cqw, 30px)',
                    boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                  }}
                >
                  <IconBadge
                    size={40}
                    radius={8}
                    background="#FFFFFF"
                    color={idx === 1 || idx === 2 ? green : darkGold}
                    style={{ marginBottom: 14 }}
                  >
                    <GroupIcon size={20} weight="duotone" />
                  </IconBadge>
                  <h3 style={h3Small}>{group.title}</h3>
                  <ul style={{ margin: '14px 0 0', padding: 0 }}>
                    {group.links.map((item) => (
                      <li key={item.label} style={{ listStyle: 'none', borderTop: '1px solid rgba(10,61,55,0.09)' }}>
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
                </SpotlightCard>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
