import { Briefcase, Buildings, ChartPieSlice, MapTrifold } from '@phosphor-icons/react'
import residentialPhoto from '../../../../assets/images/home/residential-showcase.jpg'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { CommercialIllustration, PlottedIllustration, ReitsIllustration } from '../../../../shared/illustrations'
import { Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
import { darkGold, gold, green, h2, h3, h3Small, lead, sectionStyle, wrap } from '../../../../shared/theme'
import { IconBadge, LineList } from '../../../../shared/ui'
import { residential, segments, subtitle, title } from './data'

const segmentVisuals = [
  { Icon: MapTrifold, Art: PlottedIllustration },
  { Icon: Briefcase, Art: CommercialIllustration },
  { Icon: ChartPieSlice, Art: ReitsIllustration },
]

export default function SegmentsDesktop() {
  return (
    <section style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <h2 style={h2}>{title}</h2>
          <p style={lead}>{subtitle}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <div
            style={{
              marginTop: 'clamp(28px, 2.8cqw, 42px)',
              background: '#F4F0E5',
              borderRadius: 8,
              padding: 'clamp(24px, 3cqw, 44px) clamp(20px, 3.4cqw, 48px)',
                          }}
          >
            <div className="zr" style={{ display: 'grid', alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <IconBadge size={40} radius={8} background="#FFFFFF" color={green}>
                    <Buildings size={20} weight="duotone" />
                  </IconBadge>
                  <h3 style={h3}>{residential.title}</h3>
                </div>
                <div
                  className="zart"
                  style={{
                    marginTop: 18,
                    borderRadius: 8,
                    overflow: 'hidden',
                    aspectRatio: '16 / 9',
                    border: '1px solid rgba(10,61,55,0.08)',
                    boxShadow: '0 22px 44px -18px rgba(6,38,34,0.28), 0 4px 12px -4px rgba(6,38,34,0.1)',
                    background: '#E8E2D2',
                  }}
                >
                  <ProgressiveImage
                    src={residentialPhoto}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
              <div className="z3l" style={{ display: 'grid' }}>
                {residential.groups.map((group) => (
                  <div key={group.label}>
                    <p style={{ margin: '0 0 10px', fontSize: 16.5, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{group.label}</p>
                    <LineList items={group.items} alpha={0.1} />
                  </div>
                ))}
              </div>
            </div>
            <div
              className="z3o z3m"
              style={{
                display: 'grid',
                marginTop: 'clamp(30px, 3.2cqw, 44px)',
                paddingTop: 'clamp(26px, 2.8cqw, 38px)',
                borderTop: '1px solid rgba(10,61,55,0.09)',
              }}
            >
              {segments.map((segment, idx) => {
                const visual = segmentVisuals[idx] ?? segmentVisuals[0]
                const SegIcon = visual.Icon
                const SegArt = visual.Art
                return (
                  <SpotlightCard
                    key={segment.title}
                    className="fare-card"
                    spotlightColor={idx === 1 ? 'rgba(27,118,107,0.14)' : 'rgba(230,194,88,0.18)'}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 8,
                      padding: '18px 18px 16px',
                                            display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div style={{ borderRadius: 8, overflow: 'hidden', marginBottom: 16 }}>
                      <SegArt />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <IconBadge size={36} radius={8} background="#F4F0E5" color={idx === 1 ? green : darkGold}>
                        <SegIcon size={19} weight="duotone" />
                      </IconBadge>
                      <h3 style={h3Small}>{segment.title}</h3>
                    </div>
                    <div style={{ marginTop: 14 }}>
                      <LineList items={segment.items} alpha={0.09} dotColor={idx === 1 ? '#1B766B' : gold} />
                    </div>
                  </SpotlightCard>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
