import { ChatTeardropText } from '@phosphor-icons/react'
import { useState } from 'react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { ContextDialog, InfoPopover, InfoTooltip } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { PillarIconChip, PillarIllustration, PillarsHeaderBridge, type PillarKind } from '../../../../shared/PillarIllustrations'
import { body, darkGold, green, grey, h2, h3, lead, sectionStyle, wrap } from '../../../../shared/theme'
import { ArrowIcon, LineList } from '../../../../shared/ui'
import { banner, note, pillars, title } from './data'

const sampleLabels = ['Your mentor asks', 'Call review', 'One problem, in depth']

export default function PillarsDesktop() {
  const [openSampleIndex, setOpenSampleIndex] = useState<number | null>(null)
  const activePillar = openSampleIndex !== null ? pillars[openSampleIndex] : null

  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px 24px' }}>
            <div style={{ maxWidth: 740 }}>
              <h2 style={h2}>{title}</h2>
              <p style={lead}>{banner}</p>
            </div>
            <InfoTooltip content="Open any pillar's sample card below to preview a real FARE scenario.">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 14,
                  fontWeight: 600,
                  color: grey,
                  padding: '5px 11px',
                  borderRadius: 999,
                  background: '#F4F0E5',
                  cursor: 'pointer',
                }}
              >
                <ChatTeardropText size={15} weight="duotone" style={{ color: darkGold }} />
                <span>{note}</span>
              </span>
            </InfoTooltip>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div style={{ marginTop: 'clamp(28px, 2.8cqw, 42px)' }}>
            <div
              style={{
                width: 'fit-content',
                maxWidth: '100%',
                margin: '0 auto',
                position: 'relative',
                zIndex: 2,
                marginBottom: -1,
                background: '#FBF3D9',
                border: '1px solid rgba(150,110,27,0.22)',
                borderBottom: 0,
                borderRadius: '8px 8px 0 0',
                padding: '9px 18px',
              }}
            >
              <PillarsHeaderBridge />
            </div>
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                background: 'linear-gradient(180deg, #FBF3D9 0%, #FAF6EC 48px, #FAF6EC 100%)',
                border: '1px solid rgba(150,110,27,0.22)',
                borderRadius: 8,
                padding: 12,
              }}
            >
              <ul className="zp3" style={{ margin: 0, padding: 0, display: 'grid' }}>
                {pillars.map((pillar, i) => (
                  <li
                    key={pillar.title}
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                    }}
                  >
                    <SpotlightCard
                      className="zpl"
                      spotlightColor={i === 1 ? 'rgba(27, 118, 107, 0.14)' : 'rgba(230, 194, 88, 0.18)'}
                      style={{
                        flex: 1,
                        background: pillar.background,
                        borderRadius: 8,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                  <div style={{ padding: '22px 24px 20px', flex: 1 }}>
                    <PillarIllustration index={i as PillarKind} />
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <PillarIconChip index={i as PillarKind} />
                        <h3 style={h3}>{pillar.title}</h3>
                      </div>
                      <InfoPopover label={`${pillar.items.length} areas`} title={`${pillar.title} · Areas covered`}>
                        <LineList className="z2" items={pillar.items} alpha={pillar.itemAlpha} />
                      </InfoPopover>
                    </div>
                    <p style={{ margin: '8px 0 0', color: pillar.taglineColor, fontSize: 18.5, lineHeight: 1.38, fontWeight: 600 }}>{pillar.tagline}</p>
                    <p style={{ ...body, margin: '10px 0 0', color: pillar.textColor }}>{pillar.description}</p>
                  </div>
                    <div
                      style={{
                        margin: '0 24px',
                        borderRadius: '8px 8px 0 0',
                        overflow: 'hidden',
                        background: '#FFFFFF',
                        border: '1px solid rgba(10,61,55,0.09)',
                        borderBottom: 0,
                        boxShadow: '0 8px 20px -16px rgba(6,38,34,0.14)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenSampleIndex(i)}
                        style={{
                          width: '100%',
                          boxSizing: 'border-box',
                          border: 0,
                          margin: 0,
                          background: 'transparent',
                          padding: '15px 18px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontFamily: 'inherit',
                        }}
                      >
                        <span>
                          <span style={{ display: 'block', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: darkGold }}>
                            {note}
                          </span>
                          <span style={{ display: 'block', marginTop: 2, fontSize: 16.5, fontWeight: 600, color: green }}>
                            {sampleLabels[i] ?? pillar.title}
                          </span>
                        </span>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            padding: '6px 12px',
                            borderRadius: 999,
                            background: '#F4F0E5',
                            color: green,
                            fontSize: 13.5,
                            fontWeight: 600,
                            flex: 'none',
                          }}
                        >
                          <span>Preview</span>
                          <ArrowIcon size={14} />
                        </span>
                      </button>
                    </div>
                  </SpotlightCard>
                </li>
              ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <ContextDialog
        open={activePillar !== null}
        onClose={() => setOpenSampleIndex(null)}
        eyebrow={activePillar ? `${activePillar.title} · ${note}` : undefined}
        title={activePillar ? activePillar.tagline : ''}
        footerNote={note}
      >
        {activePillar?.sample}
      </ContextDialog>
    </section>
  )
}
