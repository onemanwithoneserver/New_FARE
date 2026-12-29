import { BriefcaseBusiness, Building2, Map, PieChart } from 'lucide-react'
import residentialPhoto from '../../../../assets/images/home/residential-showcase.jpg'
import { CommercialIllustration, PlottedIllustration, ReitsIllustration } from '../../../../shared/illustrations'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, h2, h3, h3Small, lead, ring, sectionStyle, wrap } from '../../../../shared/theme'
import { IconBadge, LineList } from '../../../../shared/ui'
import { residential, segments, subtitle, title } from './data'

const segmentVisuals = [
  { Icon: Map, Art: PlottedIllustration },
  { Icon: BriefcaseBusiness, Art: CommercialIllustration },
  { Icon: PieChart, Art: ReitsIllustration },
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
              background: '#F5F1E6',
              borderRadius: 20,
              padding: 'clamp(24px, 3cqw, 44px) clamp(20px, 3.4cqw, 48px)',
              boxShadow: ring(0.08),
            }}
          >
            <div className="zr" style={{ display: 'grid', alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <IconBadge size={38} radius={10} background="#FFFFFF" color={green} borderColor="rgba(11,59,54,0.1)">
                    <Building2 size={18} strokeWidth={1.9} />
                  </IconBadge>
                  <h3 style={h3}>{residential.title}</h3>
                </div>
                <div
                  className="zart"
                  style={{
                    marginTop: 18,
                    borderRadius: 14,
                    overflow: 'hidden',
                    aspectRatio: '16 / 9',
                    boxShadow: ring(0.1),
                    background: '#E8E2D2',
                  }}
                >
                  <img src={residentialPhoto} alt="" loading="lazy" />
                </div>
              </div>
              <div className="z3l" style={{ display: 'grid' }}>
                {residential.groups.map((group) => (
                  <div key={group.label}>
                    <p style={{ margin: '0 0 10px', fontSize: 16.5, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{group.label}</p>
                    <LineList items={group.items} alpha={0.18} />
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
                borderTop: `1.5px solid rgba(11,59,54,0.18)`,
              }}
            >
              {segments.map((segment, idx) => {
                const visual = segmentVisuals[idx] ?? segmentVisuals[0]
                const SegIcon = visual.Icon
                const SegArt = visual.Art
                return (
                  <div
                    key={segment.title}
                    className="fare-card"
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 16,
                      padding: '18px 18px 16px',
                      boxShadow: ring(0.08),
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div style={{ borderRadius: 10, overflow: 'hidden', marginBottom: 16 }}>
                      <SegArt />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <IconBadge size={32} radius={9} background="#F5F1E6" color={idx === 1 ? green : darkGold} borderColor="rgba(11,59,54,0.08)">
                        <SegIcon size={15} strokeWidth={2} />
                      </IconBadge>
                      <h3 style={h3Small}>{segment.title}</h3>
                    </div>
                    <div style={{ marginTop: 14 }}>
                      <LineList items={segment.items} alpha={0.14} dotColor={idx === 1 ? '#2F7F76' : gold} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
