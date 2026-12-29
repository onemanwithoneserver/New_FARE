import { Clock } from 'lucide-react'
import { motion } from 'motion/react'
import { EASE, gold, green, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero } from './data'

export default function FreelanceHeroDesktop() {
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

            <motion.div
              className="fmp"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              style={{ minWidth: 0 }}
            >
              <svg aria-hidden="true" viewBox="0 0 560 400" style={{ display: 'block', width: '100%', height: 'auto', fontFamily: 'Figtree, sans-serif' }}>
                <g stroke="#8FC7BE" strokeOpacity=".2">
                  <path d="M90 0V400" />
                  <path d="M210 0V400" />
                  <path d="M350 0V400" />
                  <path d="M470 0V400" />
                  <path d="M0 90H560" />
                  <path d="M0 180H560" />
                  <path d="M0 280H560" />
                  <path d="M0 350H560" />
                </g>
                <g fill="none" stroke="#FFFFFF" strokeOpacity=".17" strokeLinecap="round">
                  <path d="M-10 330C90 280 150 300 240 262S340 130 570 90" strokeWidth="17" />
                  <path d="M110 -10C200 90 232 200 226 410" strokeWidth="11" />
                </g>
                <g fill="none" stroke="#E3C35A" strokeDasharray="5 8">
                  <circle cx="318" cy="200" r="66" strokeOpacity=".9" fill="#E3C35A" fillOpacity=".09" />
                  <circle cx="318" cy="200" r="118" strokeOpacity=".6" />
                  <circle cx="318" cy="200" r="172" strokeOpacity=".34" />
                </g>
                <path d="M318 236c-24-30-34-46-34-62a34 34 0 0 1 68 0c0 16-10 32-34 62z" fill="#E3C35A" />
                <circle cx="318" cy="174" r="12" fill="#0B3B36" />
                <g fill="#FFFFFF">
                  <circle cx="404" cy="124" r="9" />
                  <circle cx="214" cy="262" r="9" />
                  <circle cx="456" cy="304" r="9" />
                </g>
                {hero.distances.map((d) => (
                  <g key={d.label}>
                    <rect x={d.x} y={d.y} width={d.width} height="34" rx="17" fill="#FFFFFF" fillOpacity=".16" />
                    <text x={d.textX} y={d.textY} textAnchor="middle" fontSize="17" fontWeight="600" fill="#FFFFFF">
                      {d.label}
                    </text>
                  </g>
                ))}
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
