import { ChatsCircle, Clock, FileText, MapPin, VideoCamera } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import heroArchitectureImg from '../../../../assets/images/home/hero-architecture.jpg'
import { AnimatedShinyPill, BlurText, DotPattern, SpotlightCard } from '../../../../shared/AnimatedUI'
import { HeroScene3D } from '../../../../shared/HeroScene3D'
import { EASE } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero, topics } from './data'

const topicIcons = [MapPin, FileText, ChatsCircle, VideoCamera]

function TopicIllustration({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 420 148" className="w-full h-full block" aria-hidden="true">
        <defs>
          <linearGradient id="lrn-corridor" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5BB7AD" />
            <stop offset="100%" stopColor="#E6C258" />
          </linearGradient>
        </defs>
        <g opacity="0.2" stroke="#5BB7AD" strokeWidth="1">
          <line x1="16" y1="30" x2="404" y2="30" />
          <line x1="16" y1="68" x2="404" y2="68" />
          <line x1="16" y1="106" x2="404" y2="106" />
          <line x1="92" y1="14" x2="92" y2="134" />
          <line x1="210" y1="14" x2="210" y2="134" />
          <line x1="328" y1="14" x2="328" y2="134" />
        </g>
        <g fill="rgba(91,183,173,0.16)" stroke="rgba(91,183,173,0.34)" strokeWidth="1">
          <rect x="28" y="88" width="16" height="36" rx="2" />
          <rect x="48" y="74" width="18" height="50" rx="2" />
          <rect x="316" y="70" width="18" height="54" rx="2" />
          <rect x="340" y="52" width="20" height="72" rx="2" />
          <rect x="366" y="34" width="22" height="90" rx="2" fill="rgba(230,194,88,0.22)" stroke="#E6C258" />
        </g>
        <line x1="22" y1="124" x2="396" y2="124" stroke="rgba(230,194,88,0.36)" strokeWidth="1.2" />
        <motion.path
          d="M 46 108 C 110 106, 146 72, 210 68 C 266 64, 300 40, 348 34"
          fill="none"
          stroke="url(#lrn-corridor)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        />
        <motion.path
          d="M 46 108 C 110 106, 146 72, 210 68 C 266 64, 300 40, 348 34"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
        />
        {[
          { cx: 56, cy: 106, r: 5, fill: '#5BB7AD' },
          { cx: 210, cy: 68, r: 6, fill: '#5BB7AD' },
          { cx: 348, cy: 34, r: 7, fill: '#E6C258' },
        ].map((pt, i) => (
          <g key={i}>
            <motion.circle
              cx={pt.cx}
              cy={pt.cy}
              r={pt.r + 7}
              fill="none"
              stroke={pt.fill}
              strokeOpacity="0.45"
              strokeWidth="1.5"
              animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.7, 0.15, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.45 }}
            />
            <circle cx={pt.cx} cy={pt.cy} r={pt.r} fill={pt.fill} stroke="#062622" strokeWidth="2" />
          </g>
        ))}
      </svg>
    )
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 420 148" className="w-full h-full block" aria-hidden="true">
        <g opacity="0.26" stroke="#5BB7AD" strokeWidth="1" fill="none">
          <rect x="34" y="20" width="144" height="108" rx="6" />
          <line x1="34" y1="56" x2="178" y2="56" />
          <line x1="34" y1="92" x2="178" y2="92" />
          <line x1="82" y1="20" x2="82" y2="128" />
          <line x1="130" y1="20" x2="130" y2="128" />
        </g>
        <rect x="82" y="56" width="48" height="36" fill="rgba(230,194,88,0.16)" stroke="#E6C258" strokeWidth="1.4" />
        <motion.path
          d="M 134 74 L 222 74"
          stroke="#E6C258"
          strokeWidth="2"
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -16] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          cx="106"
          cy="74"
          r="7"
          fill="#E6C258"
          animate={{ scale: [0.95, 1.2, 0.95] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
        <motion.g
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <rect x="228" y="22" width="148" height="104" rx="8" fill="rgba(255,255,255,0.08)" stroke="rgba(230,194,88,0.5)" strokeWidth="1.4" />
          <rect x="244" y="38" width="74" height="8" rx="4" fill="#E6C258" />
          <rect x="244" y="58" width="110" height="6" rx="3" fill="rgba(217,227,223,0.45)" />
          <rect x="244" y="72" width="90" height="6" rx="3" fill="rgba(217,227,223,0.32)" />
          <rect x="244" y="86" width="98" height="6" rx="3" fill="rgba(217,227,223,0.32)" />
          <motion.g
            animate={{ scale: [0.96, 1.05, 0.96] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '348px 100px' }}
          >
            <circle cx="348" cy="100" r="18" fill="#0A3D37" stroke="#E6C258" strokeWidth="2.2" />
            <path d="M 340 100 L 346 106 L 357 94" fill="none" stroke="#E6C258" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </motion.g>
      </svg>
    )
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 420 148" className="w-full h-full block" aria-hidden="true">
        <motion.path
          d="M 118 46 C 180 46, 198 94, 260 94"
          fill="none"
          stroke="rgba(230,194,88,0.45)"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -16] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.g
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <path d="M 32 22 H 184 A 8 8 0 0 1 192 30 V 54 A 8 8 0 0 1 184 62 H 32 V 22 Z" fill="#FFFFFF" />
          <rect x="46" y="34" width="102" height="6" rx="3" fill="#0A3D37" />
          <rect x="46" y="45" width="68" height="5" rx="2.5" fill="rgba(10,61,55,0.38)" />
        </motion.g>
        <motion.g
          initial={{ x: 10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
        >
          <path d="M 122 80 H 288 V 114 A 8 8 0 0 1 280 122 H 122 A 8 8 0 0 1 114 114 V 88 A 8 8 0 0 1 122 80 Z" fill="#61BEB4" />
          <rect x="130" y="93" width="122" height="6" rx="3" fill="#0A3D37" />
          <rect x="130" y="104" width="84" height="5" rx="2.5" fill="rgba(10,61,55,0.45)" />
        </motion.g>
        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="314" y="32" width="72" height="84" rx="8" fill="rgba(230,194,88,0.16)" stroke="#E6C258" strokeWidth="1.6" />
          <circle cx="350" cy="64" r="16" fill="#E6C258" />
          <path d="M 343 64 L 348 69 L 358 58" fill="none" stroke="#0A3D37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="330" y="92" width="40" height="6" rx="3" fill="#E6C258" />
          <rect x="338" y="102" width="24" height="4" rx="2" fill="rgba(230,194,88,0.55)" />
        </motion.g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 420 148" className="w-full h-full block" aria-hidden="true">
      <g>
        <rect x="36" y="18" width="96" height="114" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(230,194,88,0.48)" strokeWidth="1.4" />
        <line x1="68" y1="18" x2="68" y2="132" stroke="rgba(230,194,88,0.16)" strokeWidth="1" />
        <line x1="100" y1="18" x2="100" y2="132" stroke="rgba(230,194,88,0.16)" strokeWidth="1" />
        <line x1="36" y1="56" x2="132" y2="56" stroke="rgba(230,194,88,0.16)" strokeWidth="1" />
        <line x1="36" y1="94" x2="132" y2="94" stroke="rgba(230,194,88,0.16)" strokeWidth="1" />
        <motion.circle
          cx="50"
          cy="32"
          r="4"
          fill="#E6C258"
          animate={{ opacity: [1, 0.25, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        />
        <circle cx="84" cy="75" r="18" fill="rgba(230,194,88,0.2)" stroke="#E6C258" strokeWidth="1.6" />
        <polygon points="80,68 92,75 80,82" fill="#E6C258" />
      </g>

      <motion.path
        d="M 140 75 L 188 75"
        stroke="rgba(91,183,173,0.55)"
        strokeWidth="2"
        strokeDasharray="4 4"
        animate={{ strokeDashoffset: [0, -16] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      />

      <g>
        <rect x="196" y="22" width="188" height="106" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(91,183,173,0.26)" strokeWidth="1.2" />
        <rect x="214" y="36" width="64" height="6" rx="3" fill="#E6C258" fillOpacity="0.82" />
        <rect x="214" y="47" width="42" height="4" rx="2" fill="rgba(217,227,223,0.42)" />
        <line x1="214" y1="114" x2="366" y2="114" stroke="rgba(230,194,88,0.34)" strokeWidth="1.2" />
        {[34, 52, 42, 62, 74, 58].map((barH, barIdx) => {
          const x = 216 + barIdx * 25
          const y = 114 - barH
          return (
            <motion.rect
              key={barIdx}
              x={x}
              y={y}
              width="14"
              height={barH}
              rx="4"
              fill={barIdx === 4 ? '#E6C258' : '#5BB7AD'}
              animate={{ scaleY: [0.72, 1, 0.78] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: barIdx * 0.16, ease: 'easeInOut' }}
              style={{ transformOrigin: `${x + 7}px 114px` }}
            />
          )
        })}
      </g>
    </svg>
  )
}

export default function LearnHeroDesktop() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  useEffect(() => {
    if (hoveredIdx !== null) return
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % topics.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [hoveredIdx])

  const currentIdx = hoveredIdx ?? activeIdx
  const activeTopic = topics[currentIdx] ?? topics[0]
  const ActiveIcon = topicIcons[currentIdx] ?? MapPin

  return (
    <section className="p-0">
      <div
        className="zh thz w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <img
          src={heroArchitectureImg}
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-0 h-full w-[62%] object-cover opacity-[0.14] pointer-events-none [mask-image:radial-gradient(ellipse_78%_84%_at_76%_44%,#000_12%,transparent_86%)] [-webkit-mask-image:radial-gradient(ellipse_78%_84%_at_76%_44%,#000_12%,transparent_86%)]"
        />
        <HeroScene3D variant="compass" opacity={0.44} />
        <DotPattern opacity={0.38} gap={28} color="rgba(91,183,173,0.18)" />
        <div className="thb frh max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="min-w-0"
          >
            <p className="mt-0 mx-0 mb-[18px]">
              <AnimatedShinyPill>{hero.eyebrow}</AnimatedShinyPill>
            </p>
            <h1
              className="m-0 font-semibold tracking-[-0.02em] text-[clamp(34px,4.1cqw,58px)] leading-[1.07] text-[#FFFFFF] text-balance"
            >
              {hero.headlineLead}
              <BlurText delay={0.14} className="block text-[#E6C258]">
                {hero.headlineHighlight}
              </BlurText>
            </h1>
            <p className="mt-[22px] mx-0 mb-[28px] max-w-[480px] text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty">
              {hero.intro}
            </p>
            <Button href={hero.cta.href} tone="gold">
              {hero.cta.label}
            </Button>
            <p className="mt-[18px] mx-0 mb-0 flex gap-[9px] items-center text-[16.5px] leading-[1.4] font-semibold text-[#E6C258]">
              <Clock aria-hidden="true" size={20} weight="duotone" className="text-[#E6C258] flex-none" />
              <span>{hero.earlyNote}</span>
            </p>
          </motion.div>

          <motion.div
            className="pvi grid gap-[12px] min-w-0"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          >
            <SpotlightCard
              spotlightColor="rgba(230,194,88,0.16)"
              className="relative overflow-hidden rounded-[8px] bg-[rgba(6,38,34,0.68)] [backdrop-filter:blur(12px)] [-webkit-backdrop-filter:blur(12px)] [border:1px_solid_rgba(230,194,88,0.28)] pt-[16px] px-[18px] pb-[14px] box-border"
            >
              <div className="flex items-center justify-between gap-[10px] pb-[12px] [border-bottom:1px_solid_rgba(91,183,173,0.18)]">
                <span
                  aria-hidden="true"
                  className="w-[36px] h-[36px] rounded-[8px] bg-[#E6C258] text-[#0A3D37] inline-flex items-center justify-center flex-none"
                >
                  <ActiveIcon size={18} weight="duotone" />
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-[17.5px] leading-[1.2] font-semibold text-[#FFFFFF] truncate">
                    {activeTopic.title}
                  </strong>
                  <span className="block text-[13.5px] leading-[1.3] text-[#D9E3DF] truncate">
                    {activeTopic.subtitle}
                  </span>
                </span>
                <span className="flex-none rounded-full py-[4px] px-[10px] bg-[rgba(230,194,88,0.16)] [border:1px_solid_rgba(230,194,88,0.3)] text-[12px] font-bold text-[#E6C258] tabular-nums">
                  0{currentIdx + 1} / 0{topics.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="h-[152px] pt-[10px]"
                >
                  <TopicIllustration index={currentIdx} />
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>

            <ul className="m-0 p-0 grid grid-cols-1 @[560px]/pg:grid-cols-2 gap-[10px] min-w-0">
              {topics.map((topic, idx) => {
                const TopicIcon = topicIcons[idx] ?? MapPin
                const isActive = currentIdx === idx
                return (
                  <li
                    key={topic.title}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => setActiveIdx(idx)}
                    className="list-none cursor-pointer min-w-0"
                  >
                    <SpotlightCard
                      spotlightColor="rgba(230,194,88,0.16)"
                      className={`box-border h-full flex gap-[12px] items-center rounded-[8px] py-[13px] px-[14px] [transition:background-color_0.22s_ease,border-color_0.22s_ease,transform_0.22s_ease] ${
                        isActive
                          ? 'bg-[rgba(255,255,255,0.14)] [border:1px_solid_#E6C258] [transform:translateY(-2px)]'
                          : 'bg-[rgba(255,255,255,0.06)] [border:1px_solid_rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.1)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex-none w-[40px] h-[40px] rounded-[8px] inline-flex items-center justify-center ${
                          isActive
                            ? 'bg-[#E6C258] text-[#0A3D37] shadow-[0_6px_14px_-6px_rgba(230,194,88,0.5)]'
                            : 'bg-[rgba(255,255,255,0.1)] text-[#E6C258]'
                        }`}
                      >
                        <TopicIcon size={20} weight="duotone" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <strong className="block text-[17px] leading-[1.24] font-semibold tracking-[-0.016em] text-[#FFFFFF]">
                          {topic.title}
                        </strong>
                        <span className="block mt-[2px] text-[14px] leading-[1.34] text-[#D9E3DF]">
                          {topic.subtitle}
                        </span>
                      </span>
                      <span
                        className={`text-[12px] font-bold flex-none tabular-nums ${
                          isActive ? 'text-[#E6C258]' : 'text-[rgba(217,227,223,0.48)]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </SpotlightCard>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
