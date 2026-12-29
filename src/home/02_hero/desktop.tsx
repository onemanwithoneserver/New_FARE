import type { MouseEvent } from 'react'
import chatArt from '../assets/hero-chat.svg'
import { darkGold, gold, green, tight, wrap } from '../shared/theme'
import { Button } from '../shared/ui'
import { audiences, hero } from './data'

function scrollToAnchor(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  e.preventDefault()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(href.slice(1))?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}

export default function HeroDesktop() {
  return (
    <section style={{ padding: '20px clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <div className="zh" style={{ background: green, position: 'relative', overflow: 'hidden', color: '#FFFFFF', borderRadius: 16 }}>
          <div
            aria-hidden="true"
            className="zw"
            style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%', maskImage: 'linear-gradient(90deg, transparent, #000 34%)' }}
          >
            <img src={chatArt} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
          </div>
          <div className="zhi" style={{ position: 'relative' }}>
            <p style={{ margin: '0 0 18px', color: gold, fontSize: 18, lineHeight: 1.35, fontWeight: 600 }}>{hero.eyebrow}</p>
            <h1 style={{ margin: 0, fontWeight: 600, letterSpacing: tight, fontSize: 'clamp(33px, 4.7cqw, 67px)', lineHeight: 1.06, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
              {hero.headline.map((text) => (
                <span key={text} style={{ display: 'block' }}>
                  {text}
                </span>
              ))}
              <span style={{ display: 'block', color: gold }}>{hero.highlight}</span>
            </h1>
            <p style={{ margin: '22px 0 28px', maxWidth: 500, fontSize: 21, lineHeight: 1.55, color: '#E6DCC4', textWrap: 'pretty' }}>{hero.intro}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={hero.register.href} tone="gold">
                {hero.register.label}
              </Button>
              <Button href={hero.quiz.href} tone="ghost" arrow={false}>
                {hero.quiz.label}
              </Button>
            </div>
          </div>
        </div>
        <div className="zhf" style={{ position: 'relative' }}>
          <ul className="zau" style={{ margin: 0, background: '#FFFFFF', borderRadius: 16, boxShadow: '0 0 0 1px rgba(11,59,54,.1)', display: 'grid' }}>
            {audiences.map((audience) => (
              <li key={audience.label} style={{ listStyle: 'none', display: 'grid' }}>
                <a
                  className="zal"
                  href={audience.href}
                  onClick={scrollToAnchor}
                  style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: green, borderTop: `4px solid ${gold}`, padding: '16px 0 0' }}
                >
                  <span style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{audience.label}</span>
                  <span style={{ margin: '9px 0 14px', fontSize: 'clamp(22px, 1.9cqw, 27px)', lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                    {audience.quote}
                  </span>
                  <span className="zak" style={{ marginTop: 'auto', fontSize: 17, lineHeight: 1.4, fontWeight: 600, textDecoration: 'underline', textDecorationThickness: 2, textUnderlineOffset: 5 }}>
                    {audience.action}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
