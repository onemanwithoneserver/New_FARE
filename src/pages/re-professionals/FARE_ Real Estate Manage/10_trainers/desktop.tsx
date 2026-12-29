import { Award, Handshake, Presentation, Repeat, Sparkles, TrendingUp, Users, Wrench } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { body, darkGold, gold, green, h2, h3, h3Small, lead, ring, sectionStyle, textLink, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button, IconBadge, LineList } from '../../../../shared/ui'
import { eyebrow, intro, journey, journeyTitle, models, modelsTitle, path, powers, powerTitle, talk, title } from './data'

const block = { marginTop: 'clamp(36px, 3.8cqw, 54px)' }
const journeyIcons = [Presentation, Repeat, Handshake, TrendingUp]
const powerIcons = [Users, Wrench, Sparkles]
const modelIcons = [Award, Handshake]

export default function TrainersDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <div
            style={{
              background: '#F0F5F2',
              borderRadius: 20,
              padding: 'clamp(30px, 4cqw, 58px) clamp(20px, 4cqw, 58px)',
              boxShadow: ring(0.1),
            }}
          >
            <p
              style={{
                margin: '0 0 12px',
                color: darkGold,
                fontSize: 17,
                lineHeight: 1.35,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: gold, flex: 'none' }} />
              <span>{eyebrow}</span>
            </p>
            <div className="ztr" style={{ display: 'grid', alignItems: 'end' }}>
              <div>
                <h2 style={h2}>{title}</h2>
                <p style={lead}>{intro}</p>
              </div>
              <div className="ztb">
                <Button href={path.href}>{path.label}</Button>
              </div>
            </div>
            <div
              style={{
                marginTop: 'clamp(28px, 3cqw, 44px)',
                background: '#F4E6B8',
                color: green,
                borderRadius: '14px 14px 0 0',
                padding: '16px 18px',
                textAlign: 'center',
                fontSize: 21,
                lineHeight: 1.28,
                fontWeight: 600,
                letterSpacing: tight,
                boxShadow: 'inset 0 0 0 1px rgba(138,102,32,0.16)',
              }}
            >
              {journeyTitle}
            </div>
            <ol className="zfl" style={{ margin: 0, padding: 0, display: 'grid' }}>
              {journey.map(({ label, background, color }, i) => {
                const StepIcon = journeyIcons[i] ?? Presentation
                return (
                  <li
                    key={label}
                    style={{
                      listStyle: 'none',
                      background,
                      color,
                      padding: '22px 14px',
                      textAlign: 'center',
                      fontSize: 17.5,
                      lineHeight: 1.3,
                      fontWeight: 600,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                    }}
                  >
                    <StepIcon aria-hidden="true" size={20} strokeWidth={1.9} style={{ opacity: 0.9 }} />
                    <span>{label}</span>
                  </li>
                )
              })}
            </ol>

            <div style={block}>
              <h3 style={h3}>{powerTitle}</h3>
              <ul className="z3o" style={{ margin: '22px 0 0', padding: 0, display: 'grid' }}>
                {powers.map((power, i) => {
                  const PowerIcon = powerIcons[i] ?? Users
                  return (
                    <li
                      key={power.title}
                      style={{
                        listStyle: 'none',
                        borderTop: `2px solid ${gold}`,
                        paddingTop: 18,
                      }}
                    >
                      <IconBadge size={36} radius={10} background="#FFFFFF" color={green} borderColor="rgba(11,59,54,0.09)" style={{ marginBottom: 12 }}>
                        <PowerIcon size={17} strokeWidth={1.9} />
                      </IconBadge>
                      <h3 style={h3Small}>{power.title}</h3>
                      <p style={{ ...body, margin: '8px 0 0' }}>{power.text}</p>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div style={block}>
              <h3 style={h3}>{modelsTitle}</h3>
              <div className="zmd" style={{ display: 'grid', marginTop: 22 }}>
                {models.map((model, i) => {
                  const ModelIcon = modelIcons[i] ?? Award
                  return (
                    <div
                      key={model.title}
                      className="fare-card"
                      style={{
                        background: model.background,
                        color: green,
                        borderRadius: 16,
                        padding: '26px 26px 26px',
                        boxShadow: ring(0.09),
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <IconBadge size={38} radius={10} background="#FFFFFF" color={i === 0 ? darkGold : green} borderColor="rgba(11,59,54,0.1)">
                          <ModelIcon size={18} strokeWidth={1.9} />
                        </IconBadge>
                        <h3 style={{ ...h3Small, fontSize: 'clamp(22px, 1.85cqw, 26px)' }}>{model.title}</h3>
                      </div>
                      <div style={{ margin: '16px 0 0' }}>
                        <LineList className="z2" items={model.points} alpha={0.2} fontSize={17} />
                      </div>
                      <p style={{ margin: '16px 0 0', fontSize: 17.5, lineHeight: 1.4, fontWeight: 600, color: i === 0 ? darkGold : green }}>{model.note}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: '4px 26px', alignItems: 'center' }}>
            <p style={{ margin: 0, fontSize: 19.5, lineHeight: 1.48, fontWeight: 600, color: green }}>{talk.text}</p>
            <a href={talk.href} target="_blank" rel="noopener" className="fare-link" style={textLink(darkGold, 18.5)}>
              <span>{talk.label}</span>
              <ArrowIcon size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
