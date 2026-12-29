import { motion } from 'motion/react'
import { Reveal } from '../../../shared/motion'
import { darkGold, EASE, green, h2, ring, sectionStyle, tight, wrap } from '../../../shared/theme'
import { nextStepCopy, trainerStages } from './data'

export default function TrainersNextStepDesktop() {
  return (
    <section className="cq" style={{ ...sectionStyle, overflow: 'hidden' }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ marginBottom: 26, maxWidth: 820 }}>
            <h2 style={h2}>{nextStepCopy.title}</h2>
          </div>
          <div style={{ background: '#FFFFFF', borderRadius: 18, boxShadow: ring(0.1), boxSizing: 'border-box', overflow: 'hidden' }}>
            <div aria-hidden="true" style={{ height: 4, background: 'linear-gradient(90deg, #E3C35A 0%, #F1E2B0 60%, #FFFFFF 100%)' }} />
            <div style={{ padding: '24px clamp(18px, 2.4cqw, 32px) 30px' }}>
              <p style={{ margin: '0 0 14px', fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{nextStepCopy.stageLabel}</p>
              <ol className="stair" style={{ margin: 0, padding: 0, display: 'flex' }}>
                {trainerStages.map((stage, i) => (
                  <motion.li
                    key={stage.title}
                    className={`st st${i} tst`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: i * 0.055, ease: EASE }}
                    style={{
                      background: stage.background,
                      color: green,
                      padding: '16px 16px 18px',
                      boxSizing: 'border-box',
                      listStyle: 'none',
                      boxShadow: ring(stage.borderAlpha),
                    }}
                  >
                    <strong style={{ display: 'block', fontSize: 17.5, lineHeight: 1.25, fontWeight: 600, letterSpacing: tight }}>{stage.title}</strong>
                    <span style={{ display: 'block', marginTop: 6, fontSize: 15.5, lineHeight: 1.4, fontWeight: 500 }}>{stage.text}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
