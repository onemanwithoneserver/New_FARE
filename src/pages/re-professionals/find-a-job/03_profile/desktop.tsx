import { Award, BadgeCheck, BookOpen, CheckCircle2, Lock, Play, Sparkles, Trophy } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, grey, h2, lead, ring, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { achievementsCard, caseStudyCard, knowledgeCard, profileSection, skillsCard, testimonialsCard } from './data'

const cardTitle = { margin: 0, color: green, fontSize: 'clamp(22px, 1.9cqw, 26px)', lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' as const }

export default function FindAJobProfileDesktop() {
  return (
    <section id="profile" style={sectionStyle}>
      <div style={wrap}>
        <Reveal>
          <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 17, lineHeight: 1.4, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: gold, flex: 'none' }} />
            <span>{profileSection.eyebrow}</span>
          </p>
          <h2 style={h2}>{profileSection.title}</h2>
          <p style={lead}>{profileSection.intro}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="pfv" style={{ margin: 'clamp(26px, 2.8cqw, 40px) 0 0', padding: 0, display: 'grid', gap: 14 }}>
            <li
              className="w2 fare-card"
              style={{
                listStyle: 'none',
                background: '#E3EFEC',
                borderRadius: 18,
                padding: 'clamp(24px, 2.2cqw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: ring(0.09),
              }}
            >
              <IconBadge size={38} radius={10} background="#FFFFFF" color={green} borderColor="rgba(11,59,54,0.1)" style={{ marginBottom: 14 }}>
                <Sparkles size={18} strokeWidth={1.9} />
              </IconBadge>
              <h3 style={cardTitle}>{skillsCard.title}</h3>
              <p style={{ margin: '7px 0 0', fontSize: 17.5, lineHeight: 1.55, color: '#17423D', textWrap: 'pretty' }}>{skillsCard.subtitle}</p>
              <div style={{ marginTop: 'auto', paddingTop: 22 }}>
                <ul style={{ margin: 0, padding: 0 }}>
                  {skillsCard.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        listStyle: 'none',
                        borderTop: '1px solid rgba(11,59,54,0.22)',
                        padding: '9px 0',
                        fontSize: 17.5,
                        lineHeight: 1.35,
                        fontWeight: 600,
                        color: green,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 9,
                      }}
                    >
                      <CheckCircle2 aria-hidden="true" size={16} strokeWidth={2.1} style={{ color: '#1F7A70', flex: 'none' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>

            <li
              className="w2 fare-card"
              style={{
                listStyle: 'none',
                background: '#FAF3DD',
                borderRadius: 18,
                padding: 'clamp(24px, 2.2cqw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: ring(0.09),
              }}
            >
              <IconBadge size={38} radius={10} background="#FFFFFF" color={darkGold} borderColor="rgba(138,102,32,0.16)" style={{ marginBottom: 14 }}>
                <Trophy size={18} strokeWidth={1.9} />
              </IconBadge>
              <h3 style={cardTitle}>{achievementsCard.title}</h3>
              <p style={{ margin: '7px 0 0', fontSize: 17.5, lineHeight: 1.55, color: '#3B3410', textWrap: 'pretty' }}>{achievementsCard.subtitle}</p>
              <div style={{ marginTop: 'auto', paddingTop: 24 }}>
                <p style={{ margin: 0, fontSize: 'clamp(40px, 3.6cqw, 48px)', lineHeight: 1.08, fontWeight: 600, letterSpacing: '-0.02em', color: green }}>
                  {achievementsCard.stat}
                </p>
                <p style={{ margin: '6px 0 0', fontSize: 17.5, lineHeight: 1.55, color: '#3B3410', textWrap: 'pretty' }}>{achievementsCard.detail}</p>
              </div>
            </li>

            <li
              className="w2 fare-card"
              style={{
                listStyle: 'none',
                background: '#F0F5F2',
                borderRadius: 18,
                padding: 'clamp(24px, 2.2cqw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: ring(0.1),
              }}
            >
              <IconBadge size={38} radius={10} background="#FFFFFF" color={green} borderColor="rgba(11,59,54,0.1)" style={{ marginBottom: 14 }}>
                <Award size={18} strokeWidth={1.9} />
              </IconBadge>
              <h3 style={cardTitle}>{testimonialsCard.title}</h3>
              <p style={{ margin: '7px 0 0', fontSize: 17.5, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{testimonialsCard.subtitle}</p>
              <div style={{ marginTop: 'auto', paddingTop: 24 }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      background: '#F3E3B0',
                      color: green,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Play size={22} fill={green} strokeWidth={1.8} style={{ marginLeft: 2 }} />
                  </span>
                  <p style={{ margin: 0, fontSize: 19, lineHeight: 1.45, fontWeight: 600, color: green, textWrap: 'pretty' }}>{testimonialsCard.quote}</p>
                </div>
              </div>
            </li>

            <li
              className="w3 fare-card"
              style={{
                listStyle: 'none',
                background: '#F5F1E6',
                borderRadius: 18,
                padding: 'clamp(24px, 2.2cqw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: ring(0.09),
              }}
            >
              <IconBadge size={38} radius={10} background="#FFFFFF" color={darkGold} borderColor="rgba(138,102,32,0.16)" style={{ marginBottom: 14 }}>
                <BookOpen size={18} strokeWidth={1.9} />
              </IconBadge>
              <h3 style={cardTitle}>{caseStudyCard.title}</h3>
              <p style={{ margin: '7px 0 0', fontSize: 17.5, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{caseStudyCard.subtitle}</p>
              <div style={{ marginTop: 'auto', paddingTop: 22 }}>
                <p style={{ margin: 0, fontSize: 19.5, lineHeight: 1.48, fontWeight: 600, color: green, textWrap: 'pretty' }}>{caseStudyCard.quote}</p>
              </div>
            </li>

            <li
              className="w3 fare-card"
              style={{
                listStyle: 'none',
                background: '#EEF5F2',
                borderRadius: 18,
                padding: 'clamp(24px, 2.2cqw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: ring(0.09),
              }}
            >
              <IconBadge size={38} radius={10} background="#FFFFFF" color={green} borderColor="rgba(11,59,54,0.1)" style={{ marginBottom: 14 }}>
                <BadgeCheck size={18} strokeWidth={1.9} />
              </IconBadge>
              <h3 style={cardTitle}>{knowledgeCard.title}</h3>
              <p style={{ margin: '7px 0 0', fontSize: 17.5, lineHeight: 1.55, color: '#17423D', textWrap: 'pretty' }}>{knowledgeCard.subtitle}</p>
              <div style={{ marginTop: 'auto', paddingTop: 22 }}>
                {knowledgeCard.scores.map(([label, score]) => (
                  <p
                    key={label}
                    style={{
                      margin: 0,
                      padding: '10px 0',
                      borderTop: '1px solid rgba(11,59,54,0.18)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 16,
                      fontSize: 17.5,
                      lineHeight: 1.4,
                      fontWeight: 600,
                      color: green,
                    }}
                  >
                    <span>{label}</span>
                    <strong style={{ fontWeight: 600, color: darkGold }}>{score}</strong>
                  </p>
                ))}
              </div>
            </li>
          </ul>

          <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{profileSection.note}</p>

          <div style={{ marginTop: 22, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <IconBadge size={38} radius={10} background="#FAF3DD" color={darkGold} borderColor="rgba(138,102,32,0.16)">
              <Lock size={18} strokeWidth={1.9} />
            </IconBadge>
            <p style={{ margin: '2px 0 0', fontSize: 17.5, lineHeight: 1.55, color: grey }}>
              <strong style={{ fontWeight: 600, color: green }}>{profileSection.privacyBold}</strong>
              {profileSection.privacyText}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
