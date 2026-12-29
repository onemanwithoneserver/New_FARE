import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, gold, grey, h2, sectionStyle, wrap } from '../../../../shared/theme'
import { ArrowIcon, Button } from '../../../../shared/ui'
import { book, nextNav } from './data'

export default function FindAJobBookDesktop() {
  return (
    <>
      <section id="book" style={{ ...sectionStyle, paddingBottom: 'clamp(52px, 5.2cqw, 76px)' }}>
        <div style={wrap}>
          <Reveal>
            <div
              className="pst"
              style={{
                background: '#FBF3DB',
                borderRadius: 8,
                display: 'flex',
                gap: '24px 40px',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderLeft: `4px solid ${gold}`,
                boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
              }}
            >
              <div>
                <h2 style={h2}>{book.title}</h2>
                <p style={{ margin: '10px 0 0', fontSize: 19.5, lineHeight: 1.55, color: '#3B3410', textWrap: 'pretty' }}>{book.text}</p>
              </div>
              <div className="tb2" style={{ flex: 'none' }}>
                <Button href={book.action.href}>{book.action.label}</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <nav className="nxt" aria-label="Next" style={{ padding: '0 clamp(20px, 3.4cqw, 48px) clamp(40px, 4cqw, 56px)' }}>
        <div
          style={{
            ...wrap,
            borderTop: '1px solid rgba(11,59,54,0.18)',
            paddingTop: 22,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px 14px',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 18, lineHeight: 1.5, color: grey }}>{nextNav.prompt}</span>
          <SmartLink
            href={nextNav.href}
            className="fare-link"
            style={{
              display: 'inline-flex',
              gap: 8,
              alignItems: 'center',
              minHeight: 44,
              fontSize: 18,
              lineHeight: 1.4,
              fontWeight: 600,
              color: darkGold,
              textUnderlineOffset: 5,
            }}
          >
            <span>{nextNav.label}</span>
            <ArrowIcon size={17} />
          </SmartLink>
        </div>
      </nav>
    </>
  )
}
