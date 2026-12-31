import {
  ArrowCounterClockwise,
  CheckCircle,
  FilmStrip,
  Headphones,
  Pause,
  PhoneCall,
  Play,
  Sparkle,
  SpeakerHigh,
  SpeakerSlash,
  UserCheck,
  VideoCamera,
  WarningCircle,
} from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SpotlightCard } from '../../../../shared/AnimatedUI'
import { Reveal } from '../../../../shared/motion'
import { darkGold, EASE, green } from '../../../../shared/theme'
import { translateText } from '../../../../shared/translations'
import { IconBadge } from '../../../../shared/ui'
import { useLanguage } from '../../../../shared/useI18n'
import { reviews } from './data'

const formatIcons = [
  <PhoneCall key="call" size={19} weight="duotone" />,
  <VideoCamera key="video" size={19} weight="duotone" />,
  <FilmStrip key="reel" size={19} weight="duotone" />,
]

const TOTAL_SECONDS = 48
const cueRanges = [
  { start: 0, mark: 8, end: 16, timestamp: '00:08' },
  { start: 16, mark: 24, end: 32, timestamp: '00:24' },
  { start: 32, mark: 41, end: 48, timestamp: '00:41' },
]

const waveformHeights = [
  14, 24, 42, 68, 36, 54, 88, 48, 22, 62,
  94, 58, 30, 18, 44, 72, 40, 26, 56, 82,
  46, 22, 52, 76, 38, 20, 48, 66, 34, 16,
  42, 64, 32, 18, 50, 74, 42, 24, 58, 86,
  44, 22, 54, 80, 38, 20, 60, 96, 52, 28,
  68, 88, 46, 26, 16,
]

const waveformBars = waveformHeights.map((h, i) => ({
  h,
  cue: i < 18 ? 0 : i < 37 ? 1 : 2,
}))

function formatTime(sec: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_SECONDS, Math.round(sec)))
  return `00:${String(clamped).padStart(2, '0')}`
}

export default function PracticeReviewsDesktop() {
  const { language } = useLanguage()
  const [activeCue, setActiveCue] = useState(2)
  const [elapsedSec, setElapsedSec] = useState(cueRanges[2].mark)
  const [isPlaying, setIsPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [activeFormat, setActiveFormat] = useState(0)

  const sessionIdRef = useRef(0)
  const playingRef = useRef(false)
  const mutedRef = useRef(false)
  const tickTimerRef = useRef<number | null>(null)

  useEffect(() => {
    playingRef.current = isPlaying
  }, [isPlaying])

  useEffect(() => {
    mutedRef.current = muted
  }, [muted])

  const stopAudioAndTick = useCallback(() => {
    sessionIdRef.current += 1
    if (tickTimerRef.current !== null) {
      window.clearInterval(tickTimerRef.current)
      tickTimerRef.current = null
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }, [])

  const playCue = useCallback(
    (cueIdx: number, continueAfter: boolean) => {
      const runCue = (idx: number, chainNext: boolean) => {
        stopAudioAndTick()
        const currentSession = sessionIdRef.current
        const range = cueRanges[idx] ?? cueRanges[0]
        const line = reviews.transcript[idx] ?? reviews.transcript[0]
        const rawLine = `${line.before}${line.highlight}${line.after}`.replace(/[“”]/g, '').trim()
        const spokenText = language === 'en' ? rawLine : translateText(rawLine, language)

        setActiveCue(idx)
        setElapsedSec(range.start)
        setIsPlaying(true)
        playingRef.current = true

        const estDurationMs = Math.max(2200, spokenText.length * 68)
        const startTime = performance.now()

        const finishCue = () => {
          if (sessionIdRef.current !== currentSession) return
          if (tickTimerRef.current !== null) {
            window.clearInterval(tickTimerRef.current)
            tickTimerRef.current = null
          }
          setElapsedSec(range.end)
          if (chainNext && playingRef.current && idx < reviews.transcript.length - 1) {
            runCue(idx + 1, true)
          } else {
            setIsPlaying(false)
            playingRef.current = false
          }
        }

        tickTimerRef.current = window.setInterval(() => {
          if (sessionIdRef.current !== currentSession) return
          const ratio = Math.min(1.4, (performance.now() - startTime) / estDurationMs)
          setElapsedSec(range.start + (range.end - range.start) * Math.min(1, ratio))
          const noSpeech = mutedRef.current || typeof window === 'undefined' || !('speechSynthesis' in window)
          const speechIdle = typeof window !== 'undefined' && 'speechSynthesis' in window && ratio >= 1.1 && !window.speechSynthesis.speaking
          if ((noSpeech && ratio >= 1) || speechIdle) {
            finishCue()
          }
        }, 60)

        if (!mutedRef.current && typeof window !== 'undefined' && 'speechSynthesis' in window) {
          const synth = window.speechSynthesis
          const utter = new SpeechSynthesisUtterance(spokenText)
          const targetLang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-IN'
          utter.lang = targetLang
          utter.rate = 0.96
          utter.pitch = 1.02
          const voices = synth.getVoices()
          const matchedVoice =
            voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ??
            voices.find((v) => v.lang.toLowerCase().startsWith(language === 'en' ? 'en' : language))
          if (matchedVoice) {
            utter.voice = matchedVoice
          }
          utter.onend = finishCue
          utter.onerror = finishCue
          synth.speak(utter)
        }
      }

      runCue(cueIdx, continueAfter)
    },
    [language, stopAudioAndTick],
  )

  useEffect(() => {
    return () => {
      stopAudioAndTick()
    }
  }, [stopAudioAndTick])

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopAudioAndTick()
      setIsPlaying(false)
      playingRef.current = false
      return
    }
    const startIdx = activeCue >= reviews.transcript.length - 1 && elapsedSec >= TOTAL_SECONDS - 1 ? 0 : activeCue
    playCue(startIdx, true)
  }

  const handleReplay = () => {
    playCue(0, true)
  }

  const handleJumpCue = (cueIdx: number) => {
    setActiveCue(cueIdx)
    playCue(cueIdx, false)
  }

  const handleToggleMute = () => {
    const nextMuted = !muted
    setMuted(nextMuted)
    mutedRef.current = nextMuted
    if (nextMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }

  const progressPct = Math.max(4, Math.min(100, (elapsedSec / TOTAL_SECONDS) * 100))

  return (
    <section
      id="reviews"
      className="pt-[clamp(44px,4.4cqw,68px)] px-[clamp(20px,3.4cqw,48px)] pb-0 scroll-mt-[12px]"
    >
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="pm2 grid items-center">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-[8px] py-[5px] px-[12px] rounded-[4px] bg-[#FBF3DB] text-[#966E1B] text-[13.5px] font-semibold mb-[14px]">
                <Headphones aria-hidden="true" size={16} weight="duotone" className="text-[#966E1B]" />
                <span>{reviews.cardEyebrow}</span>
              </div>

              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">
                {reviews.title}
              </h2>
              <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty max-w-[520px]">
                {reviews.intro}
              </p>

              <ul className="mt-[22px] mx-0 mb-0 p-0 grid gap-[8px]">
                {reviews.formats.map((format, idx) => {
                  const selected = activeFormat === idx
                  return (
                    <li key={format} className="list-none">
                      <button
                        type="button"
                        onClick={() => setActiveFormat(idx)}
                        className={`w-full box-border text-left cursor-pointer border-0 rounded-[4px] py-[12px] px-[14px] flex items-center gap-[13px] [transition:background-color_0.22s_ease,box-shadow_0.22s_ease] ${
                          selected
                            ? 'bg-[#FFFFFF] shadow-[0_12px_26px_-16px_rgba(6,38,34,0.22),inset_3px_0_0_#E6C258]'
                            : 'bg-[rgba(255,255,255,0.55)] hover:bg-[#FFFFFF]'
                        }`}
                      >
                        <IconBadge
                          size={38}
                          radius={4}
                          background={selected ? '#E8F2EF' : '#F4F0E5'}
                          color={selected ? green : darkGold}
                        >
                          {formatIcons[idx] ?? formatIcons[0]}
                        </IconBadge>
                        <span className="text-[17px] leading-[1.35] font-semibold text-[#0A3D37] flex-1 min-w-0">
                          {format}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-[8px] h-[8px] rounded-[2px] flex-none [transition:background-color_0.2s_ease,transform_0.2s_ease] ${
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
              className="fare-card box-border w-full min-w-0 bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.1)] rounded-[4px] p-[clamp(18px,2.2cqw,26px)] shadow-[0_20px_44px_-24px_rgba(6,38,34,0.22)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-[10px] pb-[12px] [border-bottom:1px_solid_rgba(10,61,55,0.08)]">
                <div className="flex items-center gap-[10px]">
                  <IconBadge size={38} radius={4} background="#FBF3DB" color={darkGold}>
                    <Headphones size={19} weight="duotone" />
                  </IconBadge>
                  <div>
                    <p className="m-0 text-[16px] leading-[1.25] font-semibold text-[#0A3D37] flex items-center gap-[8px]">
                      <span>{reviews.cardEyebrow}</span>
                      {isPlaying && !muted && (
                        <span
                          aria-hidden="true"
                          className="inline-block w-[7px] h-[7px] rounded-full bg-[#1B766B] animate-pulse"
                        />
                      )}
                    </p>
                    <span className="block mt-[2px] text-[13px] leading-[1.2] font-semibold text-[#966E1B] tabular-nums">
                      {reviews.formats[activeFormat]} · {formatTime(elapsedSec)} / {formatTime(TOTAL_SECONDS)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-[6px]">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause voice review' : 'Play voice review'}
                    className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-[4px] border-0 bg-[#0A3D37] text-[#E6C258] cursor-pointer [transition:transform_0.2s_ease,background-color_0.2s_ease] hover:bg-[#12544C]"
                  >
                    {isPlaying ? <Pause size={15} weight="fill" /> : <Play size={15} weight="fill" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay call from start"
                    className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-[4px] border-0 bg-[#F4F0E5] text-[#0A3D37] cursor-pointer [transition:background-color_0.2s_ease] hover:bg-[#EBF3F0]"
                  >
                    <ArrowCounterClockwise size={15} weight="bold" />
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={muted ? 'Unmute call voice' : 'Mute call voice'}
                    className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-[4px] border-0 bg-[#F4F0E5] text-[#0A3D37] cursor-pointer [transition:background-color_0.2s_ease] hover:bg-[#EBF3F0]"
                  >
                    {muted ? <SpeakerSlash size={16} weight="duotone" /> : <SpeakerHigh size={16} weight="duotone" />}
                  </button>
                </div>
              </div>

              <div className="mt-[12px] rounded-[4px] bg-[radial-gradient(ellipse_75%_82%_at_50%_46%,rgba(27,118,107,0.34),#041A17_88%)] pt-[14px] px-[14px] pb-[10px] relative overflow-hidden">
                <div className="relative flex items-center justify-between gap-[2px] h-[96px]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-[rgba(91,183,173,0.32)]"
                  />
                  {waveformBars.map((bar, idx) => {
                    const barPct = ((idx + 1) / waveformBars.length) * 100
                    const passed = barPct <= progressPct + 2
                    const isWarnSegment = bar.cue === 2
                    const isLiveBar = isPlaying && bar.cue === activeCue
                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        aria-label={`Jump to ${cueRanges[bar.cue].timestamp}`}
                        onClick={() => handleJumpCue(bar.cue)}
                        animate={
                          isLiveBar
                            ? { scaleY: [0.42, 1.08, 0.52], opacity: 1 }
                            : { scaleY: 1, opacity: passed ? 1 : 0.3 }
                        }
                        transition={
                          isLiveBar
                            ? { duration: 0.45, repeat: Infinity, delay: (idx % 6) * 0.055, ease: 'easeInOut' }
                            : { duration: 0.14, ease: EASE }
                        }
                        className={`relative z-[1] flex-1 max-w-[3.5px] min-w-[1.5px] border-0 p-0 cursor-pointer rounded-[2px] origin-center ${
                          isWarnSegment
                            ? passed
                              ? 'bg-[#E6C258] shadow-[0_0_8px_rgba(230,194,88,0.55)]'
                              : 'bg-[rgba(230,194,88,0.34)]'
                            : passed
                              ? 'bg-[#5BB7AD] shadow-[0_0_8px_rgba(91,183,173,0.55)]'
                              : 'bg-[rgba(91,183,173,0.32)]'
                        }`}
                        style={{ height: `${Math.round((bar.h / 100) * 90)}px` }}
                      />
                    )
                  })}
                </div>
                <div className="mt-[10px] h-[3px] w-full rounded-[2px] bg-[rgba(255,255,255,0.14)] overflow-hidden">
                  <div
                    className="h-full rounded-[2px] bg-[linear-gradient(90deg,#5BB7AD_0%,#E6C258_100%)] [transition:width_0.08s_linear]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="mt-[12px] grid gap-[6px]">
                {reviews.transcript.map((line, idx) => {
                  const active = activeCue === idx
                  const isGood = line.tone === 'good'
                  return (
                    <motion.button
                      key={line.highlight}
                      type="button"
                      onClick={() => handleJumpCue(idx)}
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className={`w-full box-border text-left cursor-pointer border-0 rounded-[4px] py-[10px] px-[12px] flex items-start gap-[10px] [transition:background-color_0.2s_ease,box-shadow_0.2s_ease] ${
                        active
                          ? isGood
                            ? 'bg-[#EBF3F0] shadow-[inset_3px_0_0_#1B766B]'
                            : 'bg-[#FAF3DD] shadow-[inset_3px_0_0_#E6C258]'
                          : 'bg-[#FBF9F4] hover:bg-[#F4F0E5]'
                      }`}
                    >
                      <span className="mt-[2px] flex-none">
                        {isGood ? (
                          <CheckCircle aria-hidden="true" size={18} weight="duotone" className="text-[#1B766B]" />
                        ) : (
                          <WarningCircle aria-hidden="true" size={18} weight="duotone" className="text-[#966E1B]" />
                        )}
                      </span>
                      <span className="flex-1 min-w-0 text-[16px] leading-[1.46] text-[#0A3D37]">
                        {line.before}
                        <span
                          className={`rounded-[2px] py-[1px] px-[6px] font-semibold ${
                            isGood ? 'bg-[#D3E6E1] text-[#0A3D37]' : 'bg-[#F3E3B0] text-[#0A3D37]'
                          }`}
                        >
                          {line.highlight}
                        </span>
                        {line.after}
                      </span>
                      <span className="mt-[3px] flex-none text-[12px] font-semibold text-[#5E7471] tabular-nums">
                        {cueRanges[idx].timestamp}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              <div className="mt-[14px] bg-[#FBF3DB] [border-left:4px_solid_#E6C258] rounded-[4px] pt-[12px] px-[15px] pb-[10px]">
                <div className="flex items-center justify-between gap-[8px] mb-[6px]">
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
                      className="py-[6px] px-0 [border-top:1px_solid_rgba(10,61,55,0.1)] grid grid-cols-[78px_minmax(0,1fr)] gap-[8px] items-baseline text-[15.5px] leading-[1.4] text-[#0A3D37]"
                    >
                      <span className="font-semibold text-[#966E1B]">{label}</span>
                      <span className={idx === reviews.breakdown.length - 1 ? 'font-semibold text-[#0A3D37]' : ''}>
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-[10px] flex items-center justify-between gap-[10px]">
                <span className="text-[13px] leading-[1.4] font-medium text-[#5E7471]">{reviews.caption}</span>
              </div>
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
