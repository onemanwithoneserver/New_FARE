import { BadgeCheck, CheckCircle2, FileText, ShieldCheck } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Reveal } from '../../../../shared/motion'
import { gold, green, h2, h3Small, tight, wrap } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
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
        background: `linear-gradient(145deg, #08302C 0%, ${green} 58%, #104842 100%)`,
        marginTop: 'clamp(56px, 5.2cqw, 82px)',
        padding: 'clamp(52px, 5cqw, 76px) clamp(20px, 3.4cqw, 48px)',
      }}
    >
      <div style={wrap}>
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
                  <FileText aria-hidden="true" size={16} strokeWidth={2} style={{ opacity: 0.8, flex: 'none' }} />
                  <span>{columns.resume}</span>
                </h3>
                <h3 style={{ ...columnTitle, color: gold }}>
                  <BadgeCheck aria-hidden="true" size={17} strokeWidth={2.1} style={{ flex: 'none' }} />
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
                        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)',
                        color: '#E7EFED',
                        borderRadius: '12px 0 0 12px',
                        fontWeight: 400,
                      }}
                    >
                      {resume}
                    </p>
                    <p
                      style={{
                        ...cell,
                        background: gold,
                        color: green,
                        borderRadius: '0 12px 12px 0',
                        fontWeight: 600,
                        letterSpacing: tight,
                      }}
                    >
                      <CheckCircle2 aria-hidden="true" size={18} strokeWidth={2.2} style={{ color: green, flex: 'none', opacity: 0.85 }} />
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
              borderTop: '1px solid rgba(255,255,255,0.18)',
              display: 'flex',
              gap: 16,
              alignItems: 'center',
            }}
          >
            <IconBadge size={44} radius={12} background="rgba(227,195,90,0.14)" color={gold} borderColor="rgba(227,195,90,0.28)">
              <ShieldCheck size={22} strokeWidth={1.9} />
            </IconBadge>
            <div>
              <h3 style={{ ...h3Small, color: '#FFFFFF' }}>{verified.title}</h3>
              <p style={{ margin: '4px 0 0', fontSize: 17.5, lineHeight: 1.52, color: '#D3E2DF', textWrap: 'pretty' }}>{verified.text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
