import type { CSSProperties } from 'react'
import { gold, green, h2, h3Small, tight, wrap } from '../shared/theme'
import { Icon } from '../shared/ui'
import { columns, comparisons, highlight, intro, title, verified } from './data'

const columnTitle: CSSProperties = { margin: 0, padding: '0 clamp(14px, 2cqw, 28px)', fontSize: 18, lineHeight: 1.3, fontWeight: 600 }
const cell: CSSProperties = { margin: 0, padding: '20px clamp(14px, 2cqw, 28px)', fontSize: 'clamp(17px, 1.5cqw, 21px)', lineHeight: 1.28, display: 'flex', alignItems: 'center' }

export default function ProfileDesktop() {
  return (
    <section style={{ background: green, marginTop: 'clamp(50px, 4.9cqw, 72px)', padding: 'clamp(48px, 4.7cqw, 68px) clamp(20px, 3.4cqw, 48px)' }}>
      <div style={wrap}>
        <div className="zpr" style={{ display: 'grid', alignItems: 'center' }}>
          <div>
            <h2 style={{ ...h2, color: '#FFFFFF' }}>
              {title}
              <span style={{ color: gold, display: 'block' }}>{highlight}</span>
            </h2>
            <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>{intro}</p>
          </div>
          <div>
            <div className="zrv" style={{ display: 'grid', marginBottom: 11 }}>
              <h3 style={{ ...columnTitle, color: '#FFFFFF' }}>{columns.resume}</h3>
              <h3 style={{ ...columnTitle, color: gold }}>{columns.profile}</h3>
            </div>
            <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 9 }}>
              {comparisons.map(([resume, profile]) => (
                <li key={resume} className="zrv" style={{ listStyle: 'none', display: 'grid' }}>
                  <p style={{ ...cell, background: '#416460', color: '#FFFFFF', borderRadius: '10px 0 0 10px', fontWeight: 400 }}>{resume}</p>
                  <p style={{ ...cell, background: gold, color: green, borderRadius: '0 10px 10px 0', fontWeight: 600, letterSpacing: tight }}>{profile}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div style={{ marginTop: 'clamp(30px, 3.2cqw, 46px)', paddingTop: 'clamp(24px, 2.4cqw, 34px)', borderTop: '1px solid rgba(255,255,255,.28)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <Icon size={28} strokeWidth={1.7} stroke={gold}>
            <path d="M12 3l7.5 2.7v5.6c0 4.6-3.1 7.8-7.5 9.7-4.4-1.9-7.5-5.1-7.5-9.7V5.7z" />
            <path d="M8.7 11.9l2.3 2.3 4.3-4.5" />
          </Icon>
          <div>
            <h3 style={{ ...h3Small, color: '#FFFFFF' }}>{verified.title}</h3>
            <p style={{ margin: '5px 0 0', fontSize: 18, lineHeight: 1.55, color: '#D9E3DF', textWrap: 'pretty' }}>{verified.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
