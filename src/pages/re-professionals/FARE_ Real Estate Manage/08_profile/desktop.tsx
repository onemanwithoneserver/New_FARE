import { CheckCircle, FileText, SealCheck } from '@phosphor-icons/react'
import type { CSSProperties } from 'react'
import { LottieVerifiedPulse } from '../../../../shared/AnimatedIllustrations'
import { DotPattern } from '../../../../shared/AnimatedUI'
import { InfoPopover } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { gold, green, h2, h3Small, heroGradient, tight, wrap } from '../../../../shared/theme'
import { columns, comparisons, highlight, intro, title, verified } from './data'

const columnTitle: CSSProperties = {
  margin: 0,
  padding: '0 clamp(14px, 2cqw, 26px)',
  fontSize: 17,
  lineHeight: 1.3,
  fontWeight: 600,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
}
const cell: CSSProperties = {
  margin: 0,
  padding: '19px clamp(14px, 2cqw, 26px)',
  fontSize: 'clamp(16.5px, 1.45cqw, 20px)',
  lineHeight: 1.3,
  display: 'flex',
  alignItems: 'center',
  gap: 11,
}

export default function ProfileDesktop() {
  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: heroGradient,
        marginTop: 'clamp(56px, 5.2cqw, 82px)',
        padding: 'clamp(52px, 5cqw, 76px) clamp(20px, 3.4cqw, 48px)',
      }}
    >
      <DotPattern opacity={0.42} />
      <div style={{ ...wrap, position: 'relative', zIndex: 1 }}>
        <Reveal>
          <div className="zpr" style={{ display: 'grid', alignItems: 'center' }}>
            <div>
              <h2 style={{ ...h2, color: '#FFFFFF' }}>
                {title}
                <span style={{ color: gold, display: 'block' }}>{highlight}</span>
              </h2>
              <p style={{ margin: '14px 0 0', fontSize: 19.5, lineHeight: 1.58, color: '#E6DCC4', textWrap: 'pretty' }}>{intro}</p>
            </div>
            <div>
              <div className="zrv" style={{ display: 'grid', marginBottom: 12 }}>
                <h3 style={{ ...columnTitle, color: '#D3E2DF' }}>
                  <FileText aria-hidden="true" size={18} weight="duotone" style={{ opacity: 0.85, flex: 'none' }} />
                  <span>{columns.resume}</span>
                </h3>
                <h3 style={{ ...columnTitle, color: gold }}>
                  <SealCheck aria-hidden="true" size={19} weight="duotone" style={{ flex: 'none' }} />
                  <span>{columns.profile}</span>
                </h3>
              </div>
              <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 10 }}>
                {comparisons.map(([resume, profile]) => (
                  <li key={resume} className="zrv zrv-row" style={{ listStyle: 'none', display: 'grid' }}>
                    <p
                      style={{
                        ...cell,
                        background: 'rgba(255,255,255,0.1)',
                        color: '#E7EFED',
                        borderRadius: '8px 0 0 8px',
                        fontWeight: 400,
                      }}
                    >
                      {resume}
                    </p>
                    <p
                      style={{
                        ...cell,
                        background: `linear-gradient(135deg, ${gold} 0%, #F0D278 100%)`,
                        color: green,
                        borderRadius: '0 8px 8px 0',
                        fontWeight: 600,
                        letterSpacing: tight,
                      }}
                    >
                      <CheckCircle aria-hidden="true" size={19} weight="duotone" style={{ color: green, flex: 'none' }} />
                      <span>{profile}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            style={{
              marginTop: 'clamp(34px, 3.4cqw, 50px)',
              paddingTop: 'clamp(24px, 2.5cqw, 34px)',
              borderTop: '1px solid rgba(255,255,255,0.14)',
              display: 'flex',
              gap: 16,
              alignItems: 'center',
            }}
          >
            <LottieVerifiedPulse size={54} />
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 16px' }}>
              <h3 style={{ ...h3Small, color: '#FFFFFF' }}>{verified.title}</h3>
              <InfoPopover label="How verification works" title={verified.title} tone="dark">
                <p style={{ margin: 0 }}>{verified.text}</p>
              </InfoPopover>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
