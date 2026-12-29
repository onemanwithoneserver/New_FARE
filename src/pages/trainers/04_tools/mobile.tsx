import { CalendarCheck, CaretLeft, CaretRight, Pause, PhoneCall, Play, UserCircle } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../../../shared/motion'
import { darkGold, gold, green, grey, h2, sectionStyle, tight, wrap } from '../../../shared/theme'
import { toolColumns, toolsCopy } from './data'
import { ToolPreview } from './desktop'

const edge = 'clamp(20px, 3.4cqw, 48px)'
const gap = 12
const colIcons = [PhoneCall, CalendarCheck, UserCircle]

export default function TrainersToolsMobile() {
  const listRef = useRef<HTMLUListElement>(null)
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  const stepWidth = () => ((listRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 296) + gap

  const goTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(toolColumns.length - 1, idx))
    setSlide(clamped)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    listRef.current?.scrollTo({ left: clamped * stepWidth(), behavior: reduced ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setSlide((current) => {
        const next = (current + 1) % toolColumns.length
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        listRef.current?.scrollTo({ left: next * stepWidth(), behavior: reduced ? 'auto' : 'smooth' })
        return next
      })
    }, 4500)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <section id="tools" className="threewrap" style={{ ...sectionStyle, overflow: 'hidden', scrollMarginTop: 12 }}>
      <div style={wrap}>
        <Reveal>
        <div style={{ marginBottom: 22 }}>
          <h2 style={h2}>{toolsCopy.title}</h2>
        </div>

        <ul
          ref={listRef}
          tabIndex={0}
          aria-label="FARE tools for trainers"
          className="slide"
          onScroll={() => setSlide(Math.max(0, Math.min(toolColumns.length - 1, Math.round((listRef.current?.scrollLeft ?? 0) / stepWidth()))))}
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
          {toolColumns.map((col, idx) => {
            const ColIcon = colIcons[idx] ?? PhoneCall
            return (
              <li
                key={col.key}
                style={{
                  flex: '1 0 296px',
                  scrollSnapAlign: 'center',
                  boxSizing: 'border-box',
                  listStyle: 'none',
                  background: '#FFFFFF',
                  borderRadius: 8,
                  boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                  overflow: 'hidden',
                }}
              >
                <div aria-hidden="true" style={{ height: 4, background: 'linear-gradient(90deg, #E6C258 0%, #F1E2B0 60%, #FFFFFF 100%)' }} />
                <ToolPreview columnKey={col.key} darkBg />
                <div style={{ padding: '20px 22px 24px' }}>
                  <div style={{ display: 'flex', gap: 13, alignItems: 'center', marginBottom: 14 }}>
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: 46,
                        height: 46,
                        borderRadius: 8,
                        background: green,
                        color: gold,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <ColIcon size={22} weight="duotone" />
                    </span>
                    <h3 style={{ margin: 0, fontWeight: 600, letterSpacing: tight, fontSize: 21, lineHeight: 1.25, color: green, textWrap: 'balance' }}>
                      {col.title}
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 8px', fontWeight: 600, letterSpacing: tight, fontSize: 19, lineHeight: 1.28, color: darkGold }}>{col.subtitle}</p>
                  <p style={{ margin: '0 0 18px', fontSize: 16.5, lineHeight: 1.5, color: grey }}>{col.text}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                    {col.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          borderRadius: 999,
                          background: '#F4F0E5',
                          color: green,
                          fontSize: 14.5,
                          lineHeight: 1.4,
                          fontWeight: 600,
                          padding: '5px 13px',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
          <div aria-hidden="true" style={{ display: 'flex', gap: 7 }}>
            {toolColumns.map((c, i) => (
              <span key={c.key} style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 8, background: i === slide ? green : '#B9CECC', transition: 'width 0.22s' }} />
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
                boxShadow: '0 8px 20px -10px rgba(6,38,34,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {paused ? <Play size={18} weight="bold" /> : <Pause size={18} weight="bold" />}
            </button>
            <button
              type="button"
              aria-label="Previous tool"
              onClick={() => goTo(slide - 1)}
              style={{
                cursor: 'pointer',
                border: 0,
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: '#FFFFFF',
                color: green,
                boxShadow: '0 8px 20px -10px rgba(6,38,34,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: slide === 0 ? 0.35 : 1,
              }}
            >
              <CaretLeft size={20} weight="bold" />
            </button>
            <button
              type="button"
              aria-label="Next tool"
              onClick={() => goTo(slide + 1)}
              style={{
                cursor: 'pointer',
                border: 0,
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: '#FFFFFF',
                color: green,
                boxShadow: '0 8px 20px -10px rgba(6,38,34,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: slide === toolColumns.length - 1 ? 0.35 : 1,
              }}
            >
              <CaretRight size={20} weight="bold" />
            </button>
          </div>
        </div>
        <p style={{ margin: '16px 0 0', textAlign: 'center', fontSize: 15, lineHeight: 1.5, color: grey }}>{toolsCopy.caption}</p>
        </Reveal>
      </div>
    </section>
  )
}
