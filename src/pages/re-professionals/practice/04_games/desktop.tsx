import { CardArt } from '../../../../shared/cardArt'
import { Reveal } from '../../../../shared/motion'
import { green, grey, h2, h3Small, lead, sectionStyle, wrap } from '../../../../shared/theme'
import { ArrowIcon } from '../../../../shared/ui'
import { games, gamesCopy } from './data'

export default function PracticeGamesDesktop() {
  return (
    <section id="games" style={{ ...sectionStyle, scrollMarginTop: 12 }}>
      <div style={wrap}>
        <Reveal>
          <div className="jhd" style={{ display: 'grid', alignItems: 'end' }}>
            <div>
              <h2 style={h2}>{gamesCopy.title}</h2>
              <p style={lead}>{gamesCopy.intro}</p>
            </div>
          </div>
        </Reveal>
        <ul className="fg q" style={{ margin: 'clamp(22px, 2.4cqw, 32px) 0 0', padding: 0, display: 'grid' }}>
          {games.map((game) => (
            <li
              key={game.title}
              className="fc fare-card"
              style={{
                listStyle: 'none',
                background: '#FFFFFF',
                borderRadius: 8,
                overflow: 'hidden',
                boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
              }}
            >
              <div className="fca" style={{ position: 'relative', overflow: 'hidden' }}>
                <CardArt kind={game.art} />
              </div>
              <div className="fcb" style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 style={h3Small}>{game.title}</h3>
                <p style={{ margin: '6px 0 0', fontSize: 16.5, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{game.description}</p>
                <div style={{ margin: '14px 0 18px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {game.tags.map((tag, i) => (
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
                  aria-label={`${gamesCopy.action}, ${game.title}`}
                  href={gamesCopy.href}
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
                  <span>{gamesCopy.action}</span>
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
