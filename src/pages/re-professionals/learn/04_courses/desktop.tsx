import { LockKey } from '@phosphor-icons/react'
import { CardArt } from '../../../../shared/cardArt'
import { Reveal } from '../../../../shared/motion'
import { green, h2, hairlineShadow, lead, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { ArrowIcon } from '../../../../shared/ui'
import { coursesCopy, previewCards } from './data'

export default function LearnCoursesDesktop() {
  return (
    <section id="courses" style={{ ...sectionStyle, scrollMarginTop: 12 }}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{coursesCopy.title}</h2>
          <p style={lead}>{coursesCopy.intro}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <div
            className="lkw"
            style={{
              position: 'relative',
              overflow: 'hidden',
              marginTop: 'clamp(24px, 2.4cqw, 34px)',
              borderRadius: 8,
              background: '#EEF5F2',
                          }}
          >
            <div className="lkg" aria-hidden="true" style={{ display: 'grid', gap: 18, padding: 22, filter: 'blur(7px)', opacity: 0.75 }}>
              {previewCards.map((card) => (
                <div key={card.art} className="lkc" style={{ background: '#FFFFFF', borderRadius: 8, overflow: 'hidden' }}>
                  <div style={{ position: 'relative', height: 170, overflow: 'hidden' }}>
                    <CardArt kind={card.art} />
                  </div>
                  <div style={{ padding: '20px 22px 26px', display: 'grid', gap: 13 }}>
                    <span style={{ display: 'block', width: card.titleWidth, height: 18, borderRadius: 4, background: 'rgba(11,59,54,0.48)' }} />
                    <span style={{ display: 'block', width: '92%', height: 11, borderRadius: 4, background: 'rgba(11,59,54,0.22)' }} />
                    <span style={{ display: 'block', width: '66%', height: 11, borderRadius: 4, background: 'rgba(11,59,54,0.22)' }} />
                    <span style={{ display: 'block', width: '100%', height: 42, borderRadius: 4, background: 'rgba(11,59,54,0.58)' }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
              <div
                style={{
                  boxSizing: 'border-box',
                  width: '100%',
                  maxWidth: 430,
                  background: 'rgba(255,255,255,0.96)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  borderRadius: 8,
                  border: '1px solid rgba(10,61,55,0.1)',
                  boxShadow: hairlineShadow,
                  padding: '30px 28px',
                  textAlign: 'center',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    background: '#F3E9CB',
                    color: green,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <LockKey size={25} weight="duotone" />
                </span>
                <h3 style={{ margin: '14px 0 0', fontSize: 24, lineHeight: 1.24, fontWeight: 600, letterSpacing: tight, color: green }}>
                  {coursesCopy.launchTitle}
                </h3>
                <a
                  className="fcl fare-link"
                  href={coursesCopy.ctaHref}
                  style={{
                    marginTop: 20,
                    display: 'inline-flex',
                    width: '100%',
                    boxSizing: 'border-box',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 9,
                    textDecoration: 'none',
                    background: green,
                    color: '#FFFFFF',
                    borderRadius: 8,
                    padding: '13px 16px',
                    fontSize: 17.5,
                    lineHeight: '24px',
                    fontWeight: 600,
                  }}
                >
                  <span>{coursesCopy.ctaLabel}</span>
                  <ArrowIcon size={16} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
