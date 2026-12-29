import { Buildings, GraduationCap, Medal } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { body, darkGold, EASE, green, h2, h3Small, lead, sectionStyle, textLink, wrap } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { help, intro, paths, title } from './data'

const pathIcons = [GraduationCap, Medal, Buildings]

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
            return (
              <motion.li
                key={path.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                style={{ listStyle: 'none', display: 'flex' }}
              >
                <SpotlightCard
                  className="fare-card"
                  spotlightColor={idx === 0 ? 'rgba(27,118,107,0.14)' : 'rgba(230,194,88,0.18)'}
                  style={{
                    flex: 1,
                    background: path.background,
                    borderRadius: 8,
                    padding: '28px 26px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 30,
                    boxShadow: path.border,
                  }}
                >
                  <div>
                    <IconBadge
                      size={44}
                      radius={8}
                      background="#FFFFFF"
                      color={idx === 0 ? green : darkGold}
                      style={{ marginBottom: 16 }}
                    >
                      <PathIcon size={22} weight="duotone" />
                    </IconBadge>
                    <h3 style={{ ...h3Small, fontSize: 'clamp(22px, 1.85cqw, 26px)' }}>{path.title}</h3>
                    <p style={{ ...body, margin: '10px 0 0', color: path.textColor }}>{path.text}</p>
                  </div>
                  <a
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
                      fontSize: 16.5,
                      lineHeight: '24px',
                      fontWeight: 600,
                      padding: '13px 16px',
                    }}
                  >
                    <span>{path.action.label}</span>
                    <ArrowIcon size={16} />
                  </a>
                </SpotlightCard>
              </motion.li>
            )
          })}
        </ul>
        <Reveal delay={0.1}>
          <p style={{ margin: '24px 0 0', fontSize: 19, lineHeight: 1.5, fontWeight: 600, color: green }}>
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
