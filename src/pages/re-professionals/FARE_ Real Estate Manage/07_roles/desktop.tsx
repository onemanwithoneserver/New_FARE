import { Building2, Handshake } from 'lucide-react'
import { motion } from 'motion/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, EASE, green, h2, h3, ring, sectionStyle, textLink, wrap } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { roles, title } from './data'

const roleIcons = [Building2, Handshake]

export default function RolesDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{title}</h2>
        </Reveal>
        <div className="zrl" style={{ display: 'grid', marginTop: 'clamp(28px, 2.8cqw, 42px)' }}>
          {roles.map((role, rIdx) => {
            const RoleIcon = roleIcons[rIdx] ?? Building2
            return (
              <Reveal key={role.title} delay={rIdx * 0.06} style={{ display: 'grid' }}>
                <div
                  className="fare-card"
                  style={{
                    background: role.background,
                    borderRadius: 18,
                    padding: 'clamp(26px, 3cqw, 44px) clamp(20px, 3cqw, 42px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: ring(0.09),
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <IconBadge
                        size={42}
                        radius={11}
                        background="#FFFFFF"
                        color={rIdx === 0 ? green : darkGold}
                        borderColor="rgba(11,59,54,0.1)"
                      >
                        <RoleIcon size={20} strokeWidth={1.9} />
                      </IconBadge>
                      <h3 style={h3}>{role.title}</h3>
                    </div>
                    <p style={{ margin: '10px 0 0', fontSize: 18.5, lineHeight: 1.55, color: role.introColor, textWrap: 'pretty' }}>{role.intro}</p>
                    <p style={{ margin: '22px 0 0', fontSize: 16.5, lineHeight: 1.35, fontWeight: 600, color: role.listLabelColor }}>{role.listLabel}</p>
                    <p style={{ margin: '6px 0 0', fontSize: 18.5, lineHeight: 1.52, fontWeight: 600, color: green, textWrap: 'pretty' }}>{role.list}</p>
                  </div>
                  <div>
                    <ol
                      className="zso"
                      style={{
                        margin: '28px 0 0',
                        padding: 0,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                        gap: 7,
                        alignItems: 'end',
                        borderBottom: `4px solid ${green}`,
                      }}
                    >
                      {role.steps.map(([label, background, color], i) => (
                        <motion.li
                          key={label}
                          className="zst"
                          initial={{ opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{ duration: 0.4, delay: 0.06 * i, ease: EASE }}
                          style={{
                            listStyle: 'none',
                            boxSizing: 'border-box',
                            background,
                            color,
                            borderRadius: '10px 10px 0 0',
                            padding: '13px 11px',
                            minHeight: 78 + i * 38,
                            fontSize: 'clamp(14px, 1.12cqw, 16px)',
                            lineHeight: 1.26,
                            fontWeight: 600,
                          }}
                        >
                          {label}
                        </motion.li>
                      ))}
                    </ol>
                    <p style={{ margin: '22px 0 4px', fontSize: 19.5, lineHeight: 1.4, fontWeight: 600, color: green }}>{role.promise}</p>
                    <a href={role.link.href} className="fare-link" style={textLink(role.link.color)}>
                      <span>{role.link.label}</span>
                      <ArrowIcon size={16} />
                    </a>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
