import { Buildings, GraduationCap, Medal } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { body, darkGold, gold, green, h2, h3Small, lead, sectionStyle, textLink, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { help, intro, paths, title } from './data'

const pathIcons = [GraduationCap, Medal, Buildings]
const pathAccents = ['#1F7A70', darkGold, gold]

export default function JourneyDesktop() {
  return (
    <section id="start" style={{ ...sectionStyle, paddingBottom: 'clamp(60px, 6cqw, 88px)' }}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{title}</h2>
          <p style={lead}>{intro}</p>
        </Reveal>

        <ul className="zs3" style={{ margin: 'clamp(28px, 2.8cqw, 40px) 0 0', padding: 0, display: 'grid' }}>
          {paths.map((path, idx) => {
            const PathIcon = pathIcons[idx] ?? GraduationCap
            const accent = pathAccents[idx] ?? gold
            return (
              <li key={path.title} style={{ listStyle: 'none', display: 'flex' }}>
                <Reveal delay={idx * 0.05} style={{ display: 'flex', flex: 1 }}>
                  <SpotlightCard
                    className="jcard"
                    spotlightColor={idx === 0 ? 'rgba(27,118,107,0.12)' : 'rgba(230,194,88,0.16)'}
                    style={{
                      flex: 1,
                      background: '#FFFFFF',
                      borderRadius: 8,
                      border: '1px solid rgba(10,61,55,0.1)',
                      borderTop: `3px solid ${accent}`,
                      padding: '26px 24px 24px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 28,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 16 }}>
                        <IconBadge
                          size={44}
                          radius={8}
                          background={path.background}
                          color={idx === 0 ? green : darkGold}
                        >
                          <PathIcon size={22} weight="duotone" />
                        </IconBadge>
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            fontVariantNumeric: 'tabular-nums',
                            color: idx === 0 ? green : darkGold,
                            opacity: 0.72,
                          }}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 style={{ ...h3Small, fontSize: 'clamp(21px, 1.75cqw, 24px)', letterSpacing: tight }}>
                        {path.title}
                      </h3>
                      <p style={{ ...body, margin: '10px 0 0', color: path.textColor }}>{path.text}</p>
                    </div>

                    <SmartLink
                      href={path.action.href}
                      className="jcta fare-shimmer-btn"
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 9,
                        textAlign: 'center',
                        textDecoration: 'none',
                        borderRadius: 8,
                        background: `linear-gradient(135deg, ${green} 0%, #12544C 100%)`,
                        color: '#FFFFFF',
                        fontSize: 16,
                        lineHeight: '24px',
                        fontWeight: 600,
                        padding: '13px 16px',
                      }}
                    >
                      <span>{path.action.label}</span>
                      <ArrowIcon size={16} />
                    </SmartLink>
                  </SpotlightCard>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal delay={0.1}>
          <p style={{ margin: '26px 0 0', fontSize: 19, lineHeight: 1.5, fontWeight: 600, color: green }}>
            {help.text}
            <a href={help.href} target="_blank" rel="noopener" className="fare-link" style={textLink(darkGold, 19)}>
              <span>{help.label}</span>
              <ArrowIcon size={16} />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
