import { Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
import { gold, green, tight, wrap } from '../../../../shared/theme'
import menMeetImg from '../../../../assets/images/hire-associates-leads/v5-men-meet.jpg'
import menScoreImg from '../../../../assets/images/hire-associates-leads/v5-men-score.jpg'
import visCardImg from '../../../../assets/images/hire-associates-leads/v5-vis-card.jpg'
import visQuizImg from '../../../../assets/images/hire-associates-leads/v6-vis-quiz.jpg'
import { waysContent } from './data'

const imageMap = {
  visQuiz: visQuizImg,
  visCard: visCardImg,
  menMeet: menMeetImg,
  menScore: menScoreImg,
}

export default function HireAssociatesWaysDesktop() {
  return (
    <section
      id="how"
      style={{
        background: green,
        marginTop: 'clamp(56px, 5.6cqw, 80px)',
        padding: 'clamp(56px, 5.6cqw, 80px) clamp(20px, 3.4cqw, 48px)',
      }}
    >
      <div style={wrap}>
        <Reveal>
          <h2
            style={{
              margin: 0,
              color: '#FFFFFF',
              fontWeight: 600,
              letterSpacing: tight,
              fontSize: 'clamp(28px, 2.9cqw, 42px)',
              lineHeight: 1.08,
              textWrap: 'balance',
            }}
          >
            {waysContent.titleLead}
            <span style={{ display: 'block', color: gold }}>{waysContent.titleAccent}</span>
          </h2>

          <ul style={{ margin: 'clamp(30px, 3.2cqw, 46px) 0 0', padding: 0 }}>
            {waysContent.ways.map((way) => (
              <li
                key={way.id}
                className="pwr"
                style={{
                  listStyle: 'none',
                  borderTop: '1px solid rgba(143, 199, 190, 0.4)',
                  display: 'grid',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: 29, lineHeight: 1.18, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                    {way.title}
                  </h3>
                  <p style={{ margin: '6px 0 0', fontSize: 20, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>{way.subtitle}</p>
                  <div style={{ marginTop: 20 }}>
                    <ul style={{ margin: 0, padding: 0 }}>
                      {way.bullets.map((b) => (
                        <li
                          key={b}
                          style={{
                            listStyle: 'none',
                            borderTop: '1px solid rgba(255, 255, 255, 0.24)',
                            padding: '8px 0',
                            fontSize: 18,
                            lineHeight: 1.35,
                            fontWeight: 600,
                            color: '#FFFFFF',
                          }}
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p style={{ margin: '16px 0 0', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: gold }}>{way.bestFor}</p>
                </div>

                <div className="psh" style={{ display: 'grid' }}>
                  {way.figures.map((fig) => (
                    <figure key={fig.id} className={fig.className} style={{ margin: 0 }}>
                      <ProgressiveImage
                        alt={fig.alt}
                        width={fig.width}
                        height={fig.height}
                        src={imageMap[fig.id]}
                        skeletonBg="rgba(255,255,255,0.08)"
                        style={{ width: '100%', height: 'auto', borderRadius: 8 }}
                      />
                      <figcaption style={{ margin: '12px 0 0', fontSize: 17, lineHeight: 1.4, color: '#D9E3DF' }}>{fig.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </li>
            ))}
          </ul>

          <p style={{ margin: '8px 0 0', fontSize: 15, lineHeight: 1.5, color: '#C9D6D2' }}>{waysContent.footnote}</p>
        </Reveal>
      </div>
    </section>
  )
}
