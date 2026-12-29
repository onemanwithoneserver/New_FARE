import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { darkGold, gold, green, grey, h2, h3Small, sectionStyle, tight, wrap } from '../../../shared/theme'
import expImg from '../../../assets/images/trainers/exp.jpg'
import { toolColumns, toolsCopy } from './data'

export function ToolPreview({ columnKey, darkBg = false }: { columnKey: 'practice' | 'implementation' | 'step-in'; darkBg?: boolean }) {
  if (columnKey === 'practice') {
    const col = toolColumns[0]
    return <img alt={col.imageAlt} src={expImg} style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '800 / 560', objectFit: 'cover' }} />
  }
  if (columnKey === 'implementation') {
    const col = toolColumns[1]
    return (
      <div
        aria-hidden="true"
        className="scr"
        style={{
          aspectRatio: '800 / 560',
          background: darkBg ? green : '#EBF3F0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 7%',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ background: '#FFFFFF', borderRadius: 8, padding: '14px 14px 15px', boxShadow: '0 8px 22px -14px rgba(6,38,34,0.16)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 14.5, lineHeight: 1.3, fontWeight: 600, color: green, marginBottom: 13 }}>
            <span>{col.plannerTitle}</span>
            <span style={{ color: darkGold }}>{col.plannerScore}</span>
          </div>
          <div style={{ display: 'flex', gap: 2 }}>
            {col.days?.map((d) => (
              <span key={d.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 7, alignItems: 'center', fontSize: 14, lineHeight: 1.2, fontWeight: 600, color: green }}>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: d.done ? green : 'transparent',
                    border: d.done ? undefined : `2px solid ${gold}`,
                    color: '#FFFFFF',
                  }}
                >
                  {d.done && <Check size={15} weight="bold" />}
                </span>
                {d.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }
  const col = toolColumns[2]
  return (
    <div
      aria-hidden="true"
      className="scr"
      style={{
        aspectRatio: '800 / 560',
        background: darkBg ? green : '#EBF3F0',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 7%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ background: '#FFFFFF', borderRadius: 8, padding: '14px 14px 15px', boxShadow: '0 8px 22px -14px rgba(6,38,34,0.16)', display: 'grid', gap: 8 }}>
        <p style={{ margin: '0 0 3px', fontSize: 14.5, lineHeight: 1.3, fontWeight: 600, color: green }}>{col.batchTitle}</p>
        {col.rows?.map((r) => (
          <div
            key={r.name}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 8,
              borderRadius: 8,
              padding: '8px 11px',
              fontSize: 14.5,
              lineHeight: 1.3,
              fontWeight: 600,
              color: green,
              background: r.warn ? (darkBg ? gold : '#F3E3B0') : '#F4F0E5',
            }}
          >
            <span style={{ whiteSpace: 'nowrap' }}>{r.name}</span>
            <span style={{ fontWeight: 600, whiteSpace: 'nowrap', color: green }}>{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TrainersToolsDesktop() {
  return (
    <section id="tools" className="threewrap" style={{ ...sectionStyle, overflow: 'hidden', scrollMarginTop: 12 }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ marginBottom: 26, maxWidth: 820 }}>
            <h2 style={h2}>{toolsCopy.title}</h2>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="three-wide">
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                background: '#FBF3DB',
                color: green,
                borderRadius: 8,
                minHeight: 84,
                boxSizing: 'border-box',
                padding: '20px 30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                boxShadow: '0 10px 26px -18px rgba(6,38,34,0.14)',
              }}
            >
              <p style={{ margin: 0, fontWeight: 600, letterSpacing: tight, fontSize: 'clamp(23px, 2.2cqw, 29px)', lineHeight: 1.24 }}>
                {toolsCopy.banner}
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, padding: '0 24px' }}>
              {toolColumns.map((col) => (
                <div key={col.key} style={{ display: 'flex', flexDirection: 'column', padding: '0 14px' }}>
                  <div aria-hidden="true" style={{ flex: 'none', height: 16, background: green, borderRadius: '0 0 4px 4px', margin: '0 -14px' }} />
                  <div style={{ flex: 1, background: '#F4F0E5', padding: '22px 28px 24px' }}>
                    <div style={{ borderRadius: 8, overflow: 'hidden', boxShadow: '0 10px 24px -16px rgba(6,38,34,0.16)' }}>
                      <ToolPreview columnKey={col.key} />
                    </div>
                    <h3 style={{ ...h3Small, margin: '18px 0 4px' }}>{col.title}</h3>
                    <p style={{ margin: '0 0 10px', fontWeight: 600, letterSpacing: tight, fontSize: 19, lineHeight: 1.28, color: darkGold }}>{col.subtitle}</p>
                    <p style={{ margin: '0 0 18px', fontSize: 17, lineHeight: 1.52, color: grey }}>{col.text}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      {col.tags.map((tag) => (
                        <span key={tag} style={{ borderRadius: 999, background: '#ECE5D3', color: green, fontSize: 14.5, lineHeight: 1.4, fontWeight: 600, padding: '5px 13px' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div aria-hidden="true" style={{ flex: 'none', height: 18, background: green, borderRadius: '4px 4px 0 0', margin: '0 -14px' }} />
                </div>
              ))}
            </div>
            <div aria-hidden="true" style={{ height: 14, background: green, borderRadius: '4px 4px 0 0' }} />
            <div
              aria-hidden="true"
              style={{
                height: 16,
                borderRadius: '0 0 8px 8px',
                background: 'repeating-linear-gradient(120deg, #AEC5C3 0px, #AEC5C3 2px, #EAE3CE 2px, #EAE3CE 11px)',
              }}
            />
          </div>
          <p style={{ margin: '16px 0 0', textAlign: 'center', fontSize: 15, lineHeight: 1.5, color: grey }}>{toolsCopy.caption}</p>
        </Reveal>
      </div>
    </section>
  )
}
