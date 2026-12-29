import {
  ArrowCounterClockwise,
  CheckCircle,
  FilmStrip,
  Headphones,
  Pause,
  PhoneCall,
  Play,
  Sparkle,
  UserCheck,
  VideoCamera,
  WarningCircle,
} from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { darkGold, EASE, green } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { reviews } from './data'

const formatIcons = [
  <PhoneCall key="call" size={19} weight="duotone" />,
  <VideoCamera key="video" size={19} weight="duotone" />,
  <FilmStrip key="reel" size={19} weight="duotone" />,
]

const cueTimestamps = ['00:08', '00:24', '00:41']

const waveformBars = [
  { h: 28, cue: 0 },
  { h: 48, cue: 0 },
  { h: 72, cue: 0 },
  { h: 54, cue: 0 },
  { h: 86, cue: 0 },
  { h: 64, cue: 0 },
  { h: 40, cue: 0 },
  { h: 68, cue: 0 },
  { h: 52, cue: 1 },
  { h: 88, cue: 1 },
  { h: 76, cue: 1 },
  { h: 44, cue: 1 },
  { h: 92, cue: 1 },
  { h: 60, cue: 1 },
  { h: 48, cue: 1 },
  { h: 70, cue: 1 },
  { h: 38, cue: 2 },
  { h: 74, cue: 2 },
  { h: 94, cue: 2 },
  { h: 62, cue: 2 },
  { h: 82, cue: 2 },
  { h: 46, cue: 2 },
  { h: 58, cue: 2 },
  { h: 32, cue: 2 },
]

export default function PracticeReviewsDesktop() {
  const [activeCue, setActiveCue] = useState(2)
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeFormat, setActiveFormat] = useState(0)

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setActiveCue((prev) => {
        if (prev >= reviews.transcript.length - 1) {
          setIsPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, 1500)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  const handleTogglePlay = () => {
    if (!isPlaying && activeCue >= reviews.transcript.length - 1) {
      setActiveCue(0)
      setIsPlaying(true)
      return
    }
    setIsPlaying((prev) => !prev)
  }

  const handleReplay = () => {
    setActiveCue(0)
    setIsPlaying(true)
  }

  return (
    <section
      id="reviews"
      className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 scroll-mt-[12px]"
    >
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="pm2 grid items-center">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-[8px] py-[5px] px-[12px] rounded-full bg-[#FBF3DB] [border:1px_solid_rgba(150,110,27,0.22)] text-[#966E1B] text-[13.5px] font-semibold mb-[14px]">
                <Headphones aria-hidden="true" size={16} weight="duotone" className="text-[#966E1B]" />
                <span>{reviews.cardEyebrow}</span>
              </div>

              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
                {reviews.title}
              </h2>
              <p className="mt-[14px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty max-w-[520px]">
                {reviews.intro}
              </p>

              <ul className="mt-[26px] mx-0 mb-0 p-0 grid gap-[10px]">
                {reviews.formats.map((format, idx) => {
                  const selected = activeFormat === idx
                  return (
                    <li key={format} className="list-none">
                      <button
                        type="button"
                        onClick={() => setActiveFormat(idx)}
                        className={`w-full box-border text-left cursor-pointer rounded-[8px] py-[13px] px-[16px] flex items-center gap-[13px] [transition:background-color_0.22s_ease,border-color_0.22s_ease,box-shadow_0.22s_ease] ${
                          selected
                            ? 'bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.24)] shadow-[0_10px_22px_-14px_rgba(6,38,34,0.2)]'
                            : 'bg-[rgba(255,255,255,0.58)] [border:1px_solid_rgba(10,61,55,0.09)] hover:bg-[#FFFFFF] hover:[border:1px_solid_rgba(10,61,55,0.18)]'
                        }`}
                      >
                        <IconBadge
                          size={38}
                          radius={8}
                          background={selected ? '#E8F2EF' : '#F4F0E5'}
                          color={selected ? green : darkGold}
                        >
                          {formatIcons[idx] ?? formatIcons[0]}
                        </IconBadge>
                        <span className="text-[17.5px] leading-[1.35] font-semibold text-[#0A3D37] flex-1 min-w-0">
                          {format}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-[8px] h-[8px] rounded-full flex-none [transition:background-color_0.2s_ease,transform_0.2s_ease] ${
                            selected ? 'bg-[#E6C258] scale-110' : 'bg-[rgba(10,61,55,0.16)] scale-100'
                          }`}
                        />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <SpotlightCard
              spotlightColor="rgba(230,194,88,0.16)"
              className="fare-card box-border w-full min-w-0 bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.12)] rounded-[8px] p-[clamp(20px,2.4cqw,30px)] shadow-[0_18px_38px_-22px_rgba(6,38,34,0.2)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-[10px] pb-[14px] [border-bottom:1px_solid_rgba(10,61,55,0.1)]">
                <div className="flex items-center gap-[10px]">
                  <IconBadge size={38} radius={8} background="#FBF3DB" color={darkGold}>
                    <Headphones size={19} weight="duotone" />
                  </IconBadge>
                  <div>
                    <p className="m-0 text-[16px] leading-[1.25] font-semibold text-[#0A3D37]">
                      {reviews.cardEyebrow}
                    </p>
                    <span className="block mt-[2px] text-[13px] leading-[1.2] font-semibold text-[#966E1B]">
                      {reviews.formats[activeFormat]} · {cueTimestamps[activeCue]} / 00:48
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-[6px]">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause call playback' : 'Play call playback'}
                    className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-full border-0 bg-[#0A3D37] text-[#E6C258] cursor-pointer [transition:transform_0.2s_ease,background-color_0.2s_ease] hover:bg-[#12544C]"
                  >
                    {isPlaying ? <Pause size={15} weight="fill" /> : <Play size={15} weight="fill" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay call from start"
                    className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-full [border:1px_solid_rgba(10,61,55,0.16)] bg-[#F4F0E5] text-[#0A3D37] cursor-pointer [transition:background-color_0.2s_ease] hover:bg-[#EBF3F0]"
                  >
                    <ArrowCounterClockwise size={15} weight="bold" />
                  </button>
                </div>
              </div>

              <div className="mt-[14px] rounded-[8px] bg-[#062622] py-[12px] px-[14px] flex items-center gap-[4px] h-[54px]">
                {waveformBars.map((bar, idx) => {
                  const passed = bar.cue <= activeCue
                  const isWarnSegment = bar.cue === 2
                  return (
                    <motion.span
                      key={idx}
                      animate={
                        isPlaying && bar.cue === activeCue
                          ? { scaleY: [0.55, 1, 0.65], opacity: 1 }
                          : { scaleY: 1, opacity: passed ? 1 : 0.32 }
                      }
                      transition={
                        isPlaying && bar.cue === activeCue
                          ? { duration: 0.55, repeat: Infinity, delay: (idx % 4) * 0.08, ease: 'easeInOut' }
                          : { duration: 0.25, ease: EASE }
                      }
                      className={`flex-1 rounded-full origin-center ${
                        isWarnSegment
                          ? passed
                            ? 'bg-[#E6C258]'
                            : 'bg-[rgba(230,194,88,0.35)]'
                          : passed
                            ? 'bg-[#5BB7AD]'
                            : 'bg-[rgba(91,183,173,0.32)]'
                      }`}
                      style={{ height: `${Math.round((bar.h / 100) * 30)}px` }}
                    />
                  )
                })}
              </div>

              <div className="mt-[14px] grid gap-[8px]">
                {reviews.transcript.map((line, idx) => {
                  const active = activeCue === idx
                  const isGood = line.tone === 'good'
                  return (
                    <motion.button
                      key={line.highlight}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false)
                        setActiveCue(idx)
                      }}
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className={`w-full box-border text-left cursor-pointer rounded-[8px] py-[10px] px-[12px] flex items-start gap-[10px] [transition:background-color_0.2s_ease,border-color_0.2s_ease] ${
                        active
                          ? isGood
                            ? 'bg-[#EBF3F0] [border:1px_solid_rgba(27,118,107,0.34)]'
                            : 'bg-[#FAF3DD] [border:1px_solid_rgba(150,110,27,0.42)]'
                          : 'bg-[#FBF9F4] [border:1px_solid_rgba(10,61,55,0.08)] hover:bg-[#F4F0E5]'
                      }`}
                    >
                      <span className="mt-[2px] flex-none">
                        {isGood ? (
                          <CheckCircle aria-hidden="true" size={18} weight="duotone" className="text-[#1B766B]" />
                        ) : (
                          <WarningCircle aria-hidden="true" size={18} weight="duotone" className="text-[#966E1B]" />
                        )}
                      </span>
                      <span className="flex-1 min-w-0 text-[16.5px] leading-[1.48] text-[#0A3D37]">
                        {line.before}
                        <span
                          className={`rounded-[4px] py-[1px] px-[6px] font-semibold ${
                            isGood ? 'bg-[#D3E6E1] text-[#0A3D37]' : 'bg-[#F3E3B0] text-[#0A3D37]'
                          }`}
                        >
                          {line.highlight}
                        </span>
                        {line.after}
                      </span>
                      <span className="mt-[3px] flex-none text-[12px] font-semibold text-[#5E7471] tabular-nums">
                        {cueTimestamps[idx]}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              <div className="mt-[16px] bg-[#FBF3DB] [border:1px_solid_rgba(150,110,27,0.22)] [border-left:4px_solid_#E6C258] rounded-[8px] pt-[14px] px-[16px] pb-[12px]">
                <div className="flex items-center justify-between gap-[8px] mb-[8px]">
                  <span className="inline-flex items-center gap-[7px] text-[15.5px] leading-[1.3] font-semibold text-[#0A3D37]">
                    <UserCheck aria-hidden="true" size={18} weight="duotone" className="text-[#966E1B]" />
                    <span>{reviews.reviewer}</span>
                  </span>
                  <Sparkle aria-hidden="true" size={16} weight="duotone" className="text-[#966E1B]" />
                </div>
                <div className="grid gap-[2px]">
                  {reviews.breakdown.map(([label, text], idx) => (
                    <div
                      key={label}
                      className="py-[7px] px-0 [border-top:1px_solid_rgba(10,61,55,0.12)] grid grid-cols-[78px_minmax(0,1fr)] gap-[8px] items-baseline text-[16px] leading-[1.42] text-[#0A3D37]"
                    >
                      <span className="font-semibold text-[#966E1B]">{label}</span>
                      <span className={idx === reviews.breakdown.length - 1 ? 'font-semibold text-[#0A3D37]' : ''}>
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-[12px] flex items-center justify-between gap-[10px]">
                <span className="text-[13.5px] leading-[1.4] font-medium text-[#5E7471]">{reviews.caption}</span>
              </div>
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
