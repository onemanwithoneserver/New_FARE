import { Clock, FileText, MapPin, MessageSquare, Video } from 'lucide-react'
import { motion } from 'motion/react'
import { EASE, gold, green, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero, topics } from './data'

const topicIcons = [MapPin, FileText, MessageSquare, Video]

export default function LearnHeroDesktop() {
  return (
    <section style={{ padding: '18px clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <div
          className="zh thz"
          style={{
            background: `linear-gradient(135deg, #08302C 0%, ${green} 56%, #0F4741 100%)`,
            position: 'relative',
            overflow: 'hidden',
            color: '#FFFFFF',
            borderRadius: 20,
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          }}
        >
          <div className="thb frh" style={{ position: 'relative', display: 'grid', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              style={{ minWidth: 0 }}
            >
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
                <span style={{ display: 'block', color: gold }}>{hero.headlineHighlight}</span>
              </h1>
              <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 'clamp(18px, 1.55cqw, 20.5px)', lineHeight: 1.56, color: '#E6DCC4', textWrap: 'pretty' }}>
                {hero.intro}
              </p>
              <Button href={hero.cta.href} tone="gold">
                {hero.cta.label}
              </Button>
              <p style={{ margin: '18px 0 0', display: 'flex', gap: 9, alignItems: 'center', fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: gold }}>
                <Clock aria-hidden="true" size={19} strokeWidth={2} style={{ color: gold, flex: 'none' }} />
                <span>{hero.earlyNote}</span>
              </p>
            </motion.div>

            <motion.ul
              className="pvi"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.1, ease: EASE }}
              style={{ margin: 0, padding: 0, display: 'grid', gap: 11, minWidth: 0 }}
            >
              {topics.map((topic, idx) => {
                const TopicIcon = topicIcons[idx] ?? MapPin
                return (
                  <li
                    key={topic.title}
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                      gap: 16,
                      alignItems: 'center',
                      background: 'rgba(255,255,255,0.07)',
                      boxShadow: 'inset 0 0 0 1px rgba(143,199,190,0.34)',
                      borderRadius: 14,
                      padding: '15px 20px',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: 42,
                        height: 42,
                        borderRadius: 11,
                        background: 'rgba(227,195,90,0.13)',
                        color: gold,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <TopicIcon size={21} strokeWidth={1.85} />
                    </span>
                    <span>
                      <strong style={{ display: 'block', fontSize: 19.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: '#FFFFFF' }}>
                        {topic.title}
                      </strong>
                      <span style={{ display: 'block', marginTop: 2, fontSize: 16.5, lineHeight: 1.4, color: '#D9E3DF' }}>{topic.subtitle}</span>
                    </span>
                  </li>
                )
              })}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  )
}
