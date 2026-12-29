import { CardArt } from '../../../../shared/cardArt'
import { Reveal } from '../../../../shared/motion'
import { green, grey, h2, h3Small, lead, wrap } from '../../../../shared/theme'
import { ArrowIcon } from '../../../../shared/ui'
import { quizzes, quizzesCopy } from './data'

export default function PracticeQuizzesDesktop() {
  return (
    <section id="quizzes" style={{ padding: 'clamp(36px, 3.8cqw, 56px) clamp(20px, 3.4cqw, 48px) 0', scrollMarginTop: 12 }}>
      <div style={wrap}>
        <Reveal>
          <div className="jhd" style={{ display: 'grid', alignItems: 'end' }}>
            <div>
              <h2 style={h2}>{quizzesCopy.title}</h2>
              <p style={lead}>{quizzesCopy.intro}</p>
            </div>
          </div>
        </Reveal>
        <ul className="fg a" style={{ margin: 'clamp(22px, 2.4cqw, 32px) 0 0', padding: 0, display: 'grid' }}>
          {quizzes.map((quiz) => (
            <li
              key={quiz.title}
              className={quiz.featured ? 'fc f2 fare-card' : 'fc fare-card'}
              style={{
                listStyle: 'none',
                background: '#FFFFFF',
                borderRadius: 8,
                overflow: 'hidden',
                boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
              }}
            >
              <div className="fca" style={{ position: 'relative', overflow: 'hidden' }}>
                <CardArt kind={quiz.art} />
              </div>
              <div className="fcb" style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 style={h3Small}>{quiz.title}</h3>
                <p style={{ margin: '6px 0 0', fontSize: 16.5, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{quiz.description}</p>
                <div style={{ margin: '14px 0 18px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {quiz.tags.map((tag, i) => (
                    <span
                      key={tag}
                      style={{
                        background: i === 0 ? '#D3E6E1' : '#F4F0E5',
                        color: green,
                        borderRadius: 8,
                        padding: '6px 11px',
                        fontSize: 14.5,
                        lineHeight: 1.4,
                        fontWeight: 600,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  className="fcl fare-link"
                  aria-label={`${quiz.action}, ${quiz.title}`}
                  href={quiz.href}
                  style={{
                    marginTop: 'auto',
                    display: 'flex',
                    gap: 8,
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    background: green,
                    color: '#FFFFFF',
                    borderRadius: 8,
                    padding: '11px 16px',
                    fontSize: 16.5,
                    lineHeight: '24px',
                    fontWeight: 600,
                  }}
                >
                  <span>{quiz.action}</span>
                  <ArrowIcon size={15} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
