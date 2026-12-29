import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { InfoPopover, InfoTooltip } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { green, h2, h3, sectionStyle, textLink, wrap } from '../../../../shared/theme'
import { ArrowIcon } from '../../../../shared/ui'
import { roles, title } from './data'

export default function RolesDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{title}</h2>
        </Reveal>
        <div className="zrl" style={{ display: 'grid', marginTop: 'clamp(28px, 2.8cqw, 42px)' }}>
          {roles.map((role, rIdx) => (
            <SpotlightCard
              key={role.title}
              className="fare-card"
              spotlightColor={rIdx === 0 ? 'rgba(27,118,107,0.12)' : 'rgba(230,194,88,0.16)'}
              style={{
                background: role.background,
                borderRadius: 8,
                padding: 'clamp(26px, 3cqw, 44px) clamp(22px, 3cqw, 42px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3 style={h3}>{role.title}</h3>
                <p style={{ margin: '6px 0 0', fontSize: 18.5, lineHeight: 1.52, color: role.introColor, textWrap: 'pretty' }}>{role.intro}</p>
                <div style={{ marginTop: 18 }}>
                  <InfoPopover label={role.listLabel} title={role.listLabel}>
                    <p style={{ margin: 0, fontWeight: 600, color: green, lineHeight: 1.55 }}>{role.list}</p>
                  </InfoPopover>
                </div>
              </div>
              <div>
                <ol
                  className="zso"
                  style={{
                    margin: '24px 0 0',
                    padding: 0,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                    gap: 6,
                    alignItems: 'end',
                    borderBottom: `4px solid ${green}`,
                  }}
                >
                  {role.steps.map(([label, background, color], i) => (
                    <li
                      key={label}
                      className="zst"
                      style={{
                        listStyle: 'none',
                        boxSizing: 'border-box',
                        background,
                        color,
                        borderRadius: '8px 8px 0 0',
                        padding: '13px 11px',
                        minHeight: 80 + i * 40,
                        fontSize: 'clamp(14px, 1.12cqw, 16px)',
                        lineHeight: 1.26,
                        fontWeight: 600,
                      }}
                    >
                      <InfoTooltip
                        content={`Stage ${i + 1} of ${role.steps.length}: ${label}`}
                        style={{ display: 'block', width: '100%', cursor: 'pointer' }}
                      >
                        <span>{label}</span>
                      </InfoTooltip>
                    </li>
                  ))}
                </ol>
                <p style={{ margin: '20px 0 4px', fontSize: 19, lineHeight: 1.4, fontWeight: 600, color: green }}>{role.promise}</p>
                <SmartLink href={role.link.href} className="fare-link" style={textLink(role.link.color)}>
                  <span>{role.link.label}</span>
                  <ArrowIcon size={16} />
                </SmartLink>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
