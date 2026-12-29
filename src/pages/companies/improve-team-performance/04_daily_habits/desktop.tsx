import { Reveal } from '../../../../shared/motion'
import { gold, green, grey, tight, wrap } from '../../../../shared/theme'
import { dailyHabitsContent } from './data'

export default function ImproveTeamDailyHabitsDesktop() {
  return (
    <section id="one" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <Reveal>
          <h2
            style={{
              margin: 0,
              color: green,
              fontWeight: 600,
              letterSpacing: tight,
              fontSize: 'clamp(28px, 2.9cqw, 42px)',
              lineHeight: 1.08,
              textWrap: 'balance',
            }}
          >
            {dailyHabitsContent.title}
          </h2>
          <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{dailyHabitsContent.subtitle}</p>

          <ul className="twk" style={{ margin: 'clamp(26px, 2.8cqw, 40px) 0 0', padding: 0, display: 'grid' }}>
            {dailyHabitsContent.cards.map((card) => (
              <li
                key={card.stage}
                style={{
                  listStyle: 'none',
                  background: card.bg,
                  borderRadius: 16,
                  padding: '26px 26px 30px',
                  boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)',
                }}
              >
                <p style={{ margin: '0 0 10px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: card.stageColor }}>{card.stage}</p>
                <h3 style={{ margin: 0, color: green, fontSize: 27, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                  {card.task}
                </h3>
              </li>
            ))}
          </ul>

          <figure style={{ margin: 'clamp(36px, 4cqw, 56px) 0 0', borderLeft: `4px solid ${gold}`, padding: '4px 0 4px clamp(18px, 2cqw, 28px)' }}>
            <blockquote
              style={{
                margin: 0,
                fontSize: 'clamp(25px, 2.4cqw, 34px)',
                lineHeight: 1.2,
                fontWeight: 600,
                letterSpacing: tight,
                color: green,
                textWrap: 'balance',
              }}
            >
              {dailyHabitsContent.quote}
            </blockquote>
            <figcaption style={{ marginTop: 10, fontSize: 17, lineHeight: 1.45, color: grey }}>{dailyHabitsContent.author}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
