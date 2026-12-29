import { motion } from 'motion/react'
import { SmartLink } from '../../../../shared/SmartLink'
import { darkGold, EASE, gold, green, ring, tight, wrap } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { heroContent, networkNodes } from './data'

export default function HireChannelPartnerHeroDesktop() {
  return (
    <section style={{ padding: '20px clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <div
          className="zh"
          style={{
            background: `linear-gradient(135deg, #08302C 0%, ${green} 56%, #0F4741 100%)`,
            position: 'relative',
            overflow: 'hidden',
            color: '#FFFFFF',
            borderRadius: 18,
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          }}
        >
          <div
            aria-hidden="true"
            className="zw"
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '50%',
              maskImage: 'linear-gradient(90deg, transparent, #000 30%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 30%)',
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 900 880"
              preserveAspectRatio="xMidYMid slice"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              {networkNodes.map((n) => (
                <path
                  key={`line-${n.x}-${n.y}`}
                  d={`M520 440L${n.x} ${n.y}`}
                  stroke={n.active ? '#E3C35A' : '#8FC7BE'}
                  strokeWidth={n.active ? 2 : 1.2}
                  opacity={n.active ? 0.85 : 0.2}
                />
              ))}
              {networkNodes.map((n) => {
                const headR = n.r * 0.304
                const headY = n.y - n.r * 0.33
                const shoulderY = n.y + n.r * 0.58
                const shoulderX = n.r * 0.53
                return (
                  <g key={`node-${n.x}-${n.y}`}>
                    <circle cx={n.x} cy={n.y} r={n.r} fill="#0D433D" />
                    <g
                      opacity={n.opacity}
                      stroke={n.active ? '#E3C35A' : '#8FC7BE'}
                      strokeWidth={n.active ? 2.2 : 1.6}
                      strokeLinecap="round"
                      fill="none"
                    >
                      <circle cx={n.x} cy={n.y} r={n.r} fill={n.active ? 'rgba(227,195,90,.13)' : 'none'} />
                      <circle cx={n.x} cy={headY} r={headR} />
                      <path
                        d={`M${(n.x - shoulderX).toFixed(1)} ${shoulderY.toFixed(1)}c2 -13 10 -18 ${shoulderX.toFixed(1)} -18s${(shoulderX - 2).toFixed(1)} 5 ${shoulderX.toFixed(1)} 18`}
                      />
                    </g>
                    {n.active && (
                      <>
                        <circle cx={n.x + 27} cy={n.y - 27} r="13" fill="#E3C35A" />
                        <path
                          d={`M${n.x + 21} ${n.y - 26.5}l4.2 4.2 7.8 -8.3`}
                          fill="none"
                          stroke="#0B3B36"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </>
                    )}
                  </g>
                )
              })}
              <circle cx="520" cy="440" r="62" fill="#E3C35A" />
              <g fill="none" stroke="#0B3B36" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M494 468v-50l26 -13 26 13v50zM513 468v-15h14v15M508 430h.1M532 430h.1M508 443h.1M532 443h.1" />
              </g>
            </svg>
          </div>

          <motion.div
            className="zhi"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ position: 'relative' }}
          >
            <p style={{ margin: '0 0 18px', color: gold, fontSize: 18, lineHeight: 1.35, fontWeight: 600 }}>{heroContent.eyebrow}</p>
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
              <span style={{ display: 'block', color: gold }}>{heroContent.titleAccent}</span>
            </h1>
            <p style={{ margin: '22px 0 28px', maxWidth: 480, fontSize: 21, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>
              {heroContent.intro}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={heroContent.primaryCta.href} tone="gold">
                {heroContent.primaryCta.label}
              </Button>
              <Button href={heroContent.secondaryCta.href} tone="ghost" arrow={false}>
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="zhf" style={{ position: 'relative' }}>
          <ul
            className="zau"
            style={{
              margin: 0,
              background: '#FFFFFF',
              borderRadius: 16,
              boxShadow: `${ring(0.1)}, 0 16px 36px -24px rgba(11,59,54,0.2)`,
              display: 'grid',
            }}
          >
            {heroContent.jumpCards.map((card) => (
              <li key={card.label} style={{ listStyle: 'none', display: 'grid' }}>
                <SmartLink
                  className="zal"
                  href={card.href}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    textDecoration: 'none',
                    color: green,
                    borderTop: `4px solid ${gold}`,
                    padding: '16px 0 0',
                  }}
                >
                  <span style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{card.label}</span>
                  <span
                    className="zqt"
                    style={{
                      margin: '9px 0 14px',
                      fontSize: 'clamp(22px, 1.9cqw, 27px)',
                      lineHeight: 1.2,
                      fontWeight: 600,
                      letterSpacing: tight,
                      textWrap: 'balance',
                    }}
                  >
                    {card.quote}
                  </span>
                  <span
                    className="zak"
                    style={{
                      marginTop: 'auto',
                      fontSize: 17,
                      lineHeight: 1.4,
                      fontWeight: 600,
                      textDecoration: 'underline 2px',
                      textUnderlineOffset: 5,
                    }}
                  >
                    {card.action}
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
