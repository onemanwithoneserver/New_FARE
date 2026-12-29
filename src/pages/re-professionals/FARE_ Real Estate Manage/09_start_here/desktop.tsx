import { Award, Briefcase, Compass, Rocket, TrendingUp, Trophy, Users } from 'lucide-react'
import careerGrowthArt from '../../../../assets/images/home/career-growth-art.jpg'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, h2, line, ring, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { goals, register, title } from './data'

const goalIcons = [Briefcase, TrendingUp, Trophy, Compass, Rocket, Users, Award]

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
            <div
              style={{
                marginTop: 30,
                borderRadius: 16,
                overflow: 'hidden',
                boxShadow: ring(0.09),
                background: '#F5F1E6',
                maxWidth: 440,
              }}
            >
              <img
                src={careerGrowthArt}
                alt=""
                loading="lazy"
                style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '4 / 3', objectFit: 'cover' }}
              />
            </div>
          </div>
          <ul style={{ margin: 0, padding: 0, borderBottom: line(0.18) }}>
            {goals.map((goal, i) => {
              const GoalIcon = goalIcons[i] ?? Briefcase
              return (
                <li
                  key={goal}
                  className="goal-row"
                  style={{
                    listStyle: 'none',
                    borderTop: line(0.18),
                    padding: '15px 6px',
                    fontSize: 'clamp(20px, 1.85cqw, 26px)',
                    lineHeight: 1.24,
                    fontWeight: 600,
                    letterSpacing: tight,
                    color: green,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    borderRadius: 6,
                  }}
                >
                  <span
                    className="goal-dot"
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: '#F2EDE1',
                      color: darkGold,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <GoalIcon size={16} strokeWidth={2} />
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
