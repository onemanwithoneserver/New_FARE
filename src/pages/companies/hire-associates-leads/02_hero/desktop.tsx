import { motion } from 'motion/react'
import { darkGold, EASE, gold, green, grey, ring, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { heroContent, treeBranches, treeNodes } from './data'

export default function HireAssociatesHeroDesktop() {
  return (
    <section style={{ padding: '20px clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <div
          className="zh tzh"
          style={{
            background: `linear-gradient(135deg, #08302C 0%, ${green} 56%, #0F4741 100%)`,
            position: 'relative',
            color: '#FFFFFF',
            borderRadius: 18,
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          }}
        >
          <div className="thr" style={{ display: 'grid', alignItems: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <p style={{ margin: '0 0 18px', color: gold, fontSize: 18, lineHeight: 1.4, fontWeight: 600 }}>
                {heroContent.eyebrow}
                <span style={{ display: 'block', fontWeight: 400, color: '#E6DCC4' }}>{heroContent.eyebrowSub}</span>
              </p>
              <h1
                style={{
                  margin: 0,
                  fontWeight: 600,
                  letterSpacing: tight,
                  fontSize: 'clamp(34px, 4.1cqw, 58px)',
                  lineHeight: 1.06,
                  color: '#FFFFFF',
                  textWrap: 'balance',
                }}
              >
                {heroContent.titleLead}
                <span style={{ color: gold }}>{heroContent.titleAccent}</span>
              </h1>
              <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 21, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>
                {heroContent.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Button href={heroContent.primaryCta.href} tone="gold" external>
                  {heroContent.primaryCta.label}
                </Button>
                <Button href={heroContent.secondaryCta.href} tone="ghost" arrow={false}>
                  {heroContent.secondaryCta.label}
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="ptr"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            >
              <svg aria-hidden="true" viewBox="0 0 620 446" style={{ display: 'block', width: '100%', height: 'auto' }}>
                {treeBranches.map((b) => (
                  <path
                    key={b.d}
                    d={b.d}
                    fill="none"
                    stroke={b.active ? '#E3C35A' : '#8FC7BE'}
                    strokeWidth={b.active ? 2.4 : 1.5}
                    opacity={b.active ? 1 : 0.5}
                    strokeLinejoin="round"
                    strokeDasharray={b.active ? undefined : '4 6'}
                  />
                ))}
                {treeNodes.map((n) => {
                  const headR = n.r * 0.266
                  const headY = n.cy - n.r * 0.266
                  const bodyW = n.r * 0.466
                  const bodyY = n.cy + n.r * 0.566
                  const arcR = n.r * 0.366
                  return (
                    <g
                      key={`${n.cx}-${n.cy}`}
                      fill="none"
                      stroke={n.active ? '#E3C35A' : '#8FC7BE'}
                      strokeWidth={n.active ? 2.6 : 1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={n.active ? 1 : 0.62}
                    >
                      <circle
                        cx={n.cx}
                        cy={n.cy}
                        r={n.r}
                        fill={n.active ? '#1B4A3F' : '#0E433D'}
                        strokeDasharray={n.active ? undefined : '4 6'}
                      />
                      <circle cx={n.cx} cy={headY} r={headR} />
                      <path
                        d={`M${(n.cx - bodyW).toFixed(1)} ${bodyY.toFixed(1)}v-${(n.r * 0.066).toFixed(1)}a${arcR.toFixed(1)} ${arcR.toFixed(1)} 0 0 1 ${arcR.toFixed(1)} -${arcR.toFixed(1)}h${(n.r * 0.2).toFixed(1)}a${arcR.toFixed(1)} ${arcR.toFixed(1)} 0 0 1 ${arcR.toFixed(1)} ${arcR.toFixed(1)}v${(n.r * 0.066).toFixed(1)}`}
                      />
                    </g>
                  )
                })}
              </svg>
              <p style={{ margin: '18px 0 0', display: 'flex', flexWrap: 'wrap', gap: '6px 26px', justifyContent: 'center' }}>
                <span style={{ display: 'inline-flex', gap: 9, alignItems: 'center', fontSize: 16, lineHeight: 1.4, color: '#E6DCC4' }}>
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" style={{ flex: 'none' }}>
                    <circle cx="10" cy="10" r="8" fill="none" stroke="#E3C35A" strokeWidth="2.2" />
                  </svg>
                  {heroContent.legendActive}
                </span>
                <span style={{ display: 'inline-flex', gap: 9, alignItems: 'center', fontSize: 16, lineHeight: 1.4, color: '#E6DCC4' }}>
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" style={{ flex: 'none' }}>
                    <circle cx="10" cy="10" r="8" fill="none" stroke="#8FC7BE" strokeWidth="2.2" strokeDasharray="3 3.2" />
                  </svg>
                  {heroContent.legendLeft}
                </span>
              </p>
            </motion.div>
          </div>
        </div>

        <div className="zhf" style={{ position: 'relative' }}>
          <div className="tsc" style={{ background: '#FFFFFF', borderRadius: 16, boxShadow: `${ring(0.1)}, 0 16px 36px -24px rgba(11,59,54,0.2)` }}>
            <p style={{ margin: '0 0 18px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{heroContent.familiarLabel}</p>
            <ul className="z3b" style={{ margin: 0, padding: 0, display: 'grid' }}>
              {heroContent.familiarItems.map((item) => (
                <li key={item.title} style={{ listStyle: 'none', borderTop: `4px solid ${gold}`, padding: '16px 0 0' }}>
                  <h3 style={{ margin: 0, color: green, fontSize: 23, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: '5px 0 0', fontSize: 17, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
