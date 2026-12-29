import { CheckCircle } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { gold, green, h2, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import mentorMeetImg from '../../../../assets/images/practice/v5-men-meet.jpg'
import { mentoring } from './data'

export default function PracticeMentoringDesktop() {
  return (
    <section
      id="mentoring"
      style={{
        background: `linear-gradient(145deg, #062622 0%, ${green} 58%, #104842 100%)`,
        marginTop: 'clamp(56px, 5.6cqw, 82px)',
        padding: 'clamp(56px, 5.6cqw, 82px) clamp(20px, 3.4cqw, 48px)',
        scrollMarginTop: 0,
      }}
    >
      <div style={wrap}>
        <Reveal>
          <div className="pm2" style={{ display: 'grid' }}>
            <div>
              <h2 style={{ ...h2, color: '#FFFFFF' }}>
                {mentoring.title}
                <span style={{ display: 'block', color: gold }}>{mentoring.highlight}</span>
              </h2>
              <p style={{ margin: '12px 0 0', fontSize: 19.5, lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>{mentoring.intro}</p>
              <ul style={{ margin: '26px 0 0', padding: 0 }}>
                {mentoring.steps.map((step) => (
                  <li key={step.title} style={{ listStyle: 'none', borderTop: '1px solid rgba(255,255,255,0.2)', padding: '14px 0' }}>
                    <strong style={{ display: 'block', fontSize: 19.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: '#FFFFFF' }}>
                      {step.title}
                    </strong>
                    <span style={{ display: 'block', marginTop: 3, fontSize: 16.5, lineHeight: 1.42, color: '#D9E3DF' }}>{step.detail}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: '12px 18px', alignItems: 'center' }}>
                <Button href={mentoring.cta.href} tone="gold">
                  {mentoring.cta.label}
                </Button>
              </div>
            </div>

            <div>
              <img
                className="pmi"
                alt={mentoring.imageAlt}
                width={714}
                height={584}
                loading="lazy"
                src={mentorMeetImg}
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  borderRadius: 8,
                  boxShadow: '0 16px 34px -20px rgba(6,38,34,0.35)',
                }}
              />
              <p style={{ margin: '26px 0 8px', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: gold }}>{mentoring.areasTitle}</p>
              <div className="par" style={{ display: 'grid' }}>
                {mentoring.areas.map((area) => (
                  <p
                    key={area}
                    style={{
                      margin: 0,
                      borderTop: '1px solid rgba(255,255,255,0.2)',
                      padding: '10px 0',
                      fontSize: 17.5,
                      lineHeight: 1.36,
                      fontWeight: 600,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <CheckCircle aria-hidden="true" size={17} weight="duotone" style={{ color: gold, flex: 'none', opacity: 0.92 }} />
                    <span>{area}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
