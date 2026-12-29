import { Briefcase, Compass, Medal, RocketLaunch, TrendUp, Trophy, UsersThree } from '@phosphor-icons/react'
import careerGrowthArt from '../../../../assets/images/home/career-growth-art.jpg'
import { BorderBeam } from '../../../../shared/AnimatedUI'
import { GsapFloat, Reveal } from '../../../../shared/motion'
import { darkGold, green, h2, sandMist, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { goals, register, title } from './data'

const goalIcons = [Briefcase, TrendUp, Trophy, Compass, RocketLaunch, UsersThree, Medal]

export default function StartHereDesktop() {
  return (
    <section style={sectionStyle}>
      <Reveal>
        <div className="zgo" style={{ ...wrap, display: 'grid', alignItems: 'start' }}>
          <div>
            <h2 style={h2}>{title}</h2>
            <div style={{ marginTop: 26 }}>
              <Button href={register.href}>{register.label}</Button>
            </div>
            <GsapFloat y={6} duration={4.8}>
              <div
                style={{
                  position: 'relative',
                  marginTop: 30,
                  borderRadius: 8,
                  overflow: 'hidden',
                  border: '1px solid rgba(10,61,55,0.1)',
                  boxShadow: '0 22px 46px -18px rgba(6,38,34,0.26), 0 4px 12px -4px rgba(6,38,34,0.08)',
                  background: sandMist,
                  maxWidth: 440,
                }}
              >
                <img
                  src={careerGrowthArt}
                  alt=""
                  loading="eager"
                  decoding="async"
                  style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '4 / 3', objectFit: 'cover' }}
                />
                <BorderBeam duration={10} borderRadius={8} />
              </div>
            </GsapFloat>
          </div>
          <ul style={{ margin: 0, padding: 0, borderBottom: '1px solid rgba(10,61,55,0.09)' }}>
            {goals.map((goal, i) => {
              const GoalIcon = goalIcons[i] ?? Briefcase
              return (
                <li
                  key={goal}
                  className="goal-row"
                  style={{
                    listStyle: 'none',
                    borderTop: '1px solid rgba(10,61,55,0.09)',
                    padding: '15px 6px',
                    fontSize: 'clamp(20px, 1.85cqw, 26px)',
                    lineHeight: 1.24,
                    fontWeight: 600,
                    letterSpacing: tight,
                    color: green,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    borderRadius: 4,
                  }}
                >
                  <span
                    className="goal-dot"
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: sandMist,
                      color: darkGold,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <GoalIcon size={18} weight="duotone" />
                  </span>
                  <span>{goal}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
