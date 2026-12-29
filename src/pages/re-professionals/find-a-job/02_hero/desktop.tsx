import { Building2, Clock, FileText, ShieldCheck, Sparkles, Target, User } from 'lucide-react'
import { motion } from 'motion/react'
import { darkGold, EASE, gold, green, grey, hairlineShadow, h3Small, ring, tight, wrap } from '../../../../shared/theme'
import { Button, IconBadge } from '../../../../shared/ui'
import { hero, highlightsStrip, profilePreview, resumePreview } from './data'

const stripIcons = [Sparkles, Building2, Target]

export default function FindAJobHeroDesktop() {
  return (
    <section style={{ padding: '18px clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <div
          className="zh tzh"
          style={{
            background: `linear-gradient(135deg, #08302C 0%, ${green} 56%, #0F4741 100%)`,
            position: 'relative',
            color: '#FFFFFF',
            borderRadius: 20,
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          }}
        >
          <div className="thr" style={{ display: 'grid', alignItems: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <p
                style={{
                  margin: '0 0 18px',
                  color: gold,
                  fontSize: 17,
                  lineHeight: 1.35,
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 9,
                }}
              >
                <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: gold, flex: 'none' }} />
                <span>{hero.eyebrow}</span>
              </p>
              <h1
                style={{
                  margin: 0,
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  fontSize: 'clamp(34px, 4.1cqw, 58px)',
                  lineHeight: 1.07,
                  color: '#FFFFFF',
                  textWrap: 'balance',
                }}
              >
                {hero.headlineLead}
                <span style={{ color: gold }}>{hero.headlineHighlight}</span>
              </h1>
              <p style={{ margin: '22px 0 28px', maxWidth: 470, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
                {hero.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Button href={hero.primaryCta.href} tone="gold">
                  {hero.primaryCta.label}
                </Button>
                <Button href={hero.secondaryCta.href} tone="ghost" arrow={false}>
                  {hero.secondaryCta.label}
                </Button>
              </div>
              <p style={{ margin: '18px 0 0', display: 'flex', gap: 9, alignItems: 'center', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: gold }}>
                <Clock aria-hidden="true" size={19} strokeWidth={2} style={{ color: gold, flex: 'none' }} />
                <span>{hero.earlyNote}</span>
              </p>
            </motion.div>

            <motion.div
              className="jhv"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              style={{ position: 'relative' }}
            >
              <div
                className="jrs"
                style={{
                  boxSizing: 'border-box',
                  border: '1.5px solid rgba(143,199,190,0.48)',
                  borderRadius: 16,
                  background: 'rgba(11,59,54,0.86)',
                  padding: '24px 24px 32px',
                }}
              >
                <p style={{ margin: '0 0 12px', fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: '#B9DDD8', display: 'flex', alignItems: 'center', gap: 7 }}>
                  <FileText aria-hidden="true" size={15} strokeWidth={2} />
                  <span>{resumePreview.label}</span>
                </p>
                <p style={{ margin: 0, fontSize: 20, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: '#D9E3DF' }}>{resumePreview.role}</p>
                <p style={{ margin: '3px 0 6px', fontSize: 16.5, lineHeight: 1.4, color: '#D9E3DF' }}>{resumePreview.experience}</p>
                {resumePreview.bars.map((width) => (
                  <span
                    key={width}
                    aria-hidden="true"
                    style={{ display: 'block', width, height: 9, borderRadius: 5, background: 'rgba(143,199,190,0.28)', marginTop: 13 }}
                  />
                ))}
              </div>

              <div
                className="jpf"
                style={{
                  boxSizing: 'border-box',
                  background: '#FFFFFF',
                  color: green,
                  borderRadius: 16,
                  padding: '24px 24px 22px',
                  boxShadow: `0 0 0 1px rgba(11,59,54,0.12), ${hairlineShadow}`,
                }}
              >
                <p style={{ margin: '0 0 14px', fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{profilePreview.label}</p>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 16 }}>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: 54,
                      height: 54,
                      borderRadius: '50%',
                      background: '#D3E6E1',
                      color: green,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <User size={26} strokeWidth={2} />
                  </span>
                  <div>
                    <p style={{ margin: 0, fontSize: 22, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight }}>{profilePreview.name}</p>
                    <p style={{ margin: '3px 0 0', fontSize: 16, lineHeight: 1.4, color: grey }}>{profilePreview.subtitle}</p>
                  </div>
                </div>
                <ul style={{ margin: 0, padding: 0 }}>
                  {profilePreview.highlights.map((item) => (
                    <li
                      key={item}
                      style={{ listStyle: 'none', borderTop: '1px solid rgba(11,59,54,0.14)', padding: '8px 0', fontSize: 16.5, lineHeight: 1.38, fontWeight: 600, color: green }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p style={{ margin: '12px 0 0', display: 'flex', gap: 7, alignItems: 'center', fontSize: 15.5, lineHeight: 1.4, fontWeight: 600, color: green }}>
                  <ShieldCheck aria-hidden="true" size={18} strokeWidth={2} style={{ color: darkGold, flex: 'none' }} />
                  <span>{profilePreview.badge}</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="sub-zhf"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.14, ease: EASE }}
          style={{ position: 'relative' }}
        >
          <div className="tsc" style={{ background: '#FFFFFF', borderRadius: 18, boxShadow: `${ring(0.09)}, ${hairlineShadow}` }}>
            <ol className="z3b" style={{ margin: 0, padding: 0, display: 'grid' }}>
              {highlightsStrip.map((item, idx) => {
                const StripIcon = stripIcons[idx] ?? Sparkles
                return (
                  <li key={item.title} style={{ listStyle: 'none', borderTop: `3px solid ${gold}`, padding: '16px 0 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <IconBadge size={32} radius={9} background="#FAF3DD" color={darkGold} borderColor="rgba(138,102,32,0.16)">
                        <StripIcon size={15} strokeWidth={2} />
                      </IconBadge>
                      <h3 style={h3Small}>{item.title}</h3>
                    </div>
                    <p style={{ margin: '8px 0 0', fontSize: 16.5, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{item.text}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
