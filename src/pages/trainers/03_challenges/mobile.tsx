import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { darkGold, gold, green, h2, lead, ring, sectionStyle, tight, wrap } from '../../../shared/theme'
import { Button } from '../../../shared/ui'
import { challenges, challengesCopy } from './data'
import { ChallengeGraphic } from './desktop'

const edge = 'clamp(20px, 3.4cqw, 48px)'
const gap = 12

export default function TrainersChallengesMobile() {
  const listRef = useRef<HTMLUListElement>(null)
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  const stepWidth = () => ((listRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 286) + gap

  const goTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(challenges.length - 1, idx))
    setSlide(clamped)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    listRef.current?.scrollTo({ left: clamped * stepWidth(), behavior: reduced ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setSlide((current) => {
        const next = (current + 1) % challenges.length
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        listRef.current?.scrollTo({ left: next * stepWidth(), behavior: reduced ? 'auto' : 'smooth' })
        return next
      })
    }, 4500)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <section className="probwrap" style={{ ...sectionStyle, overflow: 'hidden' }}>
      <div style={wrap}>
        <div style={{ marginBottom: 22 }}>
          <h2 style={h2}>{challengesCopy.title}</h2>
          <p style={lead}>{challengesCopy.intro}</p>
        </div>

        <ul
          ref={listRef}
          tabIndex={0}
          aria-label="Trainer challenges"
          className="slide"
          onScroll={() => setSlide(Math.max(0, Math.min(challenges.length - 1, Math.round((listRef.current?.scrollLeft ?? 0) / stepWidth()))))}
          style={{
            margin: `0 calc(-1 * ${edge})`,
            padding: `4px ${edge} 14px`,
            scrollPadding: `0 ${edge}`,
            display: 'flex',
            gap,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
          }}
        >
          {challenges.map((item) => (
            <li
              key={item.title}
              style={{
                flex: '1 0 286px',
                scrollSnapAlign: 'center',
                boxSizing: 'border-box',
                listStyle: 'none',
                background: '#FFFFFF',
                borderRadius: 16,
                boxShadow: ring(0.1),
                overflow: 'hidden',
              }}
            >
              <div aria-hidden="true" style={{ height: 4, background: 'linear-gradient(90deg, #E3C35A 0%, #F1E2B0 60%, #FFFFFF 100%)' }} />
              <div style={{ padding: 22 }}>
                <div style={{ color: green }}>
                  <ChallengeGraphic kind={item.icon} width={80} height={60} />
                </div>
                <h3 style={{ margin: '16px 0 14px', fontWeight: 600, letterSpacing: tight, fontSize: 21, lineHeight: 1.28, color: green }}>{item.title}</h3>
                <p
                  style={{
                    margin: 0,
                    background: '#F6F2E9',
                    borderRadius: 12,
                    padding: 18,
                    minHeight: 108,
                    boxSizing: 'border-box',
                    fontSize: 19.5,
                    lineHeight: 1.35,
                    fontWeight: 600,
                    color: green,
                    textWrap: 'balance',
                  }}
                >
                  {item.quote}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
          <div aria-hidden="true" style={{ display: 'flex', gap: 7 }}>
            {challenges.map((c, i) => (
              <span key={c.title} style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 9, background: i === slide ? green : '#B9CECC', transition: 'width 0.22s' }} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              aria-label={paused ? 'Play slides' : 'Pause slides'}
              onClick={() => setPaused((p) => !p)}
              style={{
                cursor: 'pointer',
                border: 0,
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: '#FFFFFF',
                color: green,
                boxShadow: ring(0.16),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {paused ? <Play size={18} strokeWidth={2.2} /> : <Pause size={18} strokeWidth={2.2} />}
            </button>
            <button
              type="button"
              aria-label="Previous challenge"
              onClick={() => goTo(slide - 1)}
              style={{
                cursor: 'pointer',
                border: 0,
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: '#FFFFFF',
                color: green,
                boxShadow: ring(0.16),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: slide === 0 ? 0.35 : 1,
              }}
            >
              <ChevronLeft size={20} strokeWidth={2.2} />
            </button>
            <button
              type="button"
              aria-label="Next challenge"
              onClick={() => goTo(slide + 1)}
              style={{
                cursor: 'pointer',
                border: 0,
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: '#FFFFFF',
                color: green,
                boxShadow: ring(0.16),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: slide === challenges.length - 1 ? 0.35 : 1,
              }}
            >
              <ChevronRight size={20} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        <div
          style={{
            margin: '22px 0 0',
            background: '#F0F5F2',
            boxShadow: `inset 0 4px 0 ${gold}, ${ring(0.09)}`,
            borderRadius: 16,
            padding: '22px 20px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <p style={{ margin: 0, color: green, fontWeight: 600, letterSpacing: tight, fontSize: 22, lineHeight: 1.15 }}>
            {challengesCopy.calloutLead}
            <span style={{ color: darkGold }}>{challengesCopy.calloutHighlight}</span>
          </p>
          <Button href={challengesCopy.calloutHref}>{challengesCopy.calloutAction}</Button>
        </div>
      </div>
    </section>
  )
}
