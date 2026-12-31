import { AnimatePresence, motion, type MotionValue, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useState } from 'react'
import { AnimatedShinyPill, BlurText, NumberTicker } from '../../../shared/AnimatedUI'
import { EASE } from '../../../shared/theme'
import { Button } from '../../../shared/ui'
import { batchCard, hero } from './data'

function TrainersScene({
  focusIdx,
  isHovered,
  pointerX,
  pointerY,
}: {
  focusIdx: number | null
  isHovered: boolean
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
}) {
  const shiftX = useSpring(pointerX, { stiffness: 180, damping: 24 })
  const shiftY = useSpring(pointerY, { stiffness: 180, damping: 24 })

  const leftHandX = useTransform(shiftX, (v) => v * 0.7)
  const leftHandY = useTransform(shiftY, (v) => v * 0.7)
  const rightHandX = useTransform(shiftX, (v) => v * 0.85)
  const rightHandY = useTransform(shiftY, (v) => v * 0.85)
  const capX = useTransform(shiftX, (v) => v * 0.5)
  const capY = useTransform(shiftY, (v) => v * 0.5)

  return (
    <svg viewBox="0 0 540 296" preserveAspectRatio="xMidYMid meet" className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id="tr-horizon-line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5BB7AD" stopOpacity="0" />
          <stop offset="12%" stopColor="#5BB7AD" stopOpacity="0.55" />
          <stop offset="88%" stopColor="#5BB7AD" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#5BB7AD" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tr-skin-l" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F4CBA8" stopOpacity="0" />
          <stop offset="28%" stopColor="#F4CBA8" stopOpacity="1" />
          <stop offset="100%" stopColor="#F4CBA8" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="tr-skin-r" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F4CBA8" stopOpacity="1" />
          <stop offset="76%" stopColor="#F4CBA8" stopOpacity="1" />
          <stop offset="100%" stopColor="#F4CBA8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="270" cy="214" rx="220" ry="52" fill="rgba(91,183,173,0.08)" />
      <rect x="20" y="211" width="500" height="2" fill="url(#tr-horizon-line)" />

      <motion.g
        animate={{ x: [-4, 4, -4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        fill="rgba(255,255,255,0.14)"
        stroke="#5BB7AD"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      >
        <path d="M 48 64 C 48 58, 56 54, 62 56 C 65 50, 74 51, 76 57 C 82 58, 83 65, 76 66 L 52 66 C 46 66, 46 64, 48 64 Z" />
        <path d="M 186 48 C 186 43, 192 40, 197 42 C 200 37, 207 38, 209 43 C 213 44, 214 49, 209 50 L 189 50 C 185 50, 184 48, 186 48 Z" />
        <path d="M 442 62 C 442 56, 449 53, 454 55 C 457 50, 465 51, 467 56 C 472 57, 473 63, 467 64 L 445 64 C 441 64, 440 62, 442 62 Z" />
        <path d="M 476 112 C 476 104, 485 100, 492 103 C 496 96, 507 97, 510 105 C 516 106, 517 115, 510 116 L 480 116 C 474 116, 474 112, 476 112 Z" />
      </motion.g>

      <g stroke="#96D3CC" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M 92 44 Q 95 40 98 44 Q 101 40 104 44" />
        <path d="M 164 60 Q 167 56 170 60 Q 173 56 176 60" />
        <path d="M 228 38 L 232 28 L 236 38 L 246 42 L 236 46 L 232 56 L 228 46 L 218 42 Z" fill="#E6C258" stroke="#062622" strokeWidth="1" />
        <path d="M 254 44 L 256 38 L 258 44 L 264 46 L 258 48 L 256 54 L 254 48 L 248 46 Z" fill="#5BB7AD" stroke="#062622" strokeWidth="1" />
      </g>

      <g stroke="#062622" strokeWidth="1.4" strokeLinejoin="round">
        <rect x="28" y="156" width="52" height="56" fill="#175C53" stroke="#5BB7AD" strokeOpacity="0.65" />
        <rect x="40" y="138" width="28" height="74" fill="#EBF3F0" />
        {[144, 154, 164, 174, 184].map((wy) => (
          <rect key={wy} x="45" y={wy} width="18" height="5" fill="#1B766B" stroke="#062622" strokeWidth="0.9" />
        ))}
        <polygon points="22,212 48,192 74,212" fill="#FBF9F4" />
        <rect x="24" y="212" width="48" height="4" fill="#5BB7AD" />
        <rect x="22" y="246" width="52" height="5" fill="#5BB7AD" />
        {[29, 38, 47, 56, 64].map((cx) => (
          <rect key={cx} x={cx} y="216" width="4" height="30" fill="#DDF0EC" />
        ))}
      </g>

      <g stroke="#062622" strokeWidth="1.3">
        <path d="M 192 212 C 190 198, 200 188, 212 192 C 218 182, 232 184, 234 196 C 242 196, 244 206, 238 212 Z" fill="#3FA193" />
        <path d="M 464 212 C 464 194, 476 178, 492 172 C 496 184, 494 196, 492 204 C 504 190, 518 182, 524 188 C 518 200, 510 208, 500 212 Z" fill="#2E867B" />
      </g>

      <g stroke="#062622" strokeWidth="1.4" strokeLinejoin="round">
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '240px', originY: '226px' }}
        >
          <circle cx="240" cy="226" r="19" fill="#2F8378" stroke="#5BB7AD" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect key={deg} x="237" y="203" width="6" height="46" rx="1.5" fill="#2F8378" stroke="#5BB7AD" transform={`rotate(${deg} 240 226)`} />
          ))}
          <circle cx="240" cy="226" r="10.5" fill="#0A3D37" stroke="#5BB7AD" />
        </motion.g>

        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 19, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '281px', originY: '234px' }}
        >
          <circle cx="281" cy="234" r="15" fill="#5BB7AD" />
          {[0, 45, 90, 135].map((deg) => (
            <rect key={deg} x="278.5" y="215" width="5" height="38" rx="1" fill="#5BB7AD" transform={`rotate(${deg} 281 234)`} />
          ))}
          <circle cx="281" cy="234" r="7.5" fill="#0A3D37" />
        </motion.g>
      </g>

      <g>
        <motion.path
          d="M 224 270 C 234 260, 244 276, 254 266 C 264 256, 274 274, 286 266 C 296 258, 304 274, 314 266"
          fill="none"
          stroke="#96D3CC"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
        />
        <circle cx="238" cy="264" r="3" fill="#5BB7AD" />
        <circle cx="254" cy="266" r="3" fill="#E6C258" />
        <circle cx="268" cy="262" r="3.2" fill="#FFFFFF" />
        <circle cx="286" cy="266" r="3" fill="#E6C258" />
        <circle cx="301" cy="269" r="3" fill="#5BB7AD" />
      </g>

      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: focusIdx === 0 ? -4 : 0, scale: focusIdx === 0 ? 1.03 : 1 }}
        transition={{ duration: 0.4, ease: EASE }}
        style={{ originX: '126px', originY: '196px' }}
        stroke="#062622"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <rect x="82" y="132" width="88" height="128" rx="4" fill="#FBF9F4" />
        <rect x="76" y="128" width="100" height="10" rx="5" fill="#DCECE8" />
        <rect x="76" y="252" width="100" height="10" rx="5" fill="#DCECE8" />
        <line x1="90" y1="138" x2="90" y2="252" strokeWidth="1.2" opacity="0.4" />

        <polygon points="116,164 111,182 121,176" fill="#0A3D37" />
        <polygon points="136,164 141,182 131,176" fill="#0A3D37" />
        <circle cx="126" cy="158" r="15" fill="#FFFFFF" />
        <circle cx="126" cy="158" r="10.5" fill="#E6C258" />
        <path d="M 121 158 L 125 162 L 132 154" fill="none" stroke="#0A3D37" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

        {[190, 200, 210, 222, 232].map((ly, idx) => (
          <line
            key={ly}
            x1="100"
            y1={ly}
            x2={idx % 2 === 0 ? 152 : 140}
            y2={ly}
            stroke="#1B766B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}

        <g transform="translate(158 178) rotate(-18)">
          <rect x="0" y="0" width="9" height="58" rx="2" fill="#1B766B" />
          <rect x="0" y="10" width="9" height="6" fill="#E6C258" />
          <polygon points="0,58 9,58 4.5,70" fill="#FFFFFF" />
          <polygon points="2.5,65 6.5,65 4.5,70" fill="#062622" />
        </g>

        <circle cx="208" cy="252" r="11" fill="#E6C258" />
        <path d="M 203 255 L 213 247 M 211 245 L 215 249" stroke="#0A3D37" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: focusIdx === 1 ? -4 : 0 }}
        transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
        stroke="#062622"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <rect x="224" y="156" width="92" height="22" rx="4" fill="#1B766B" />
        <rect x="234" y="160" width="80" height="14" rx="2" fill="#FFFFFF" />
        <line x1="242" y1="165" x2="306" y2="165" stroke="#5BB7AD" strokeWidth="1.2" />
        <line x1="242" y1="169" x2="306" y2="169" stroke="#5BB7AD" strokeWidth="1.2" />

        <rect x="218" y="178" width="104" height="26" rx="4" fill="#E6C258" />
        <rect x="228" y="183" width="92" height="16" rx="2" fill="#FFFFFF" />
        <line x1="236" y1="189" x2="310" y2="189" stroke="#C4962B" strokeWidth="1.2" />
        <line x1="236" y1="194" x2="310" y2="194" stroke="#C4962B" strokeWidth="1.2" />
        <polygon points="282,196 292,196 292,216 287,211 282,216" fill="#062622" />

        <rect x="218" y="92" width="98" height="60" fill="#FBF9F4" />
        <polygon points="212,92 246,62 316,62 316,92" fill="#DCECE8" />
        <polygon points="246,62 284,56 322,94 274,94" fill="#1B766B" />
        <polygon points="252,92 284,64 316,92 316,152 252,152" fill="#FFFFFF" />
        <polyline points="248,96 284,64 320,96" fill="none" stroke="#E6C258" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="284" cy="83" r="6" fill="#EBF3F0" />
        <line x1="284" y1="77" x2="284" y2="89" strokeWidth="1.1" />
        <line x1="278" y1="83" x2="290" y2="83" strokeWidth="1.1" />

        <rect x="277" y="114" width="14" height="38" fill="#5BB7AD" />
        <rect x="280" y="118" width="8" height="14" fill="#FFFFFF" />
        <circle cx="288" cy="136" r="1.4" fill="#062622" stroke="none" />

        <rect x="228" y="106" width="18" height="22" fill="#EBF3F0" />
        <line x1="237" y1="106" x2="237" y2="128" strokeWidth="1" />
        <line x1="228" y1="117" x2="246" y2="117" strokeWidth="1" />

        <rect x="256" y="106" width="16" height="20" fill="#EBF3F0" />
        <line x1="264" y1="106" x2="264" y2="126" strokeWidth="1" />
        <line x1="256" y1="116" x2="272" y2="116" strokeWidth="1" />

        <rect x="296" y="106" width="16" height="20" fill="#EBF3F0" />
        <line x1="304" y1="106" x2="304" y2="126" strokeWidth="1" />
        <line x1="296" y1="116" x2="312" y2="116" strokeWidth="1" />
        <rect x="214" y="150" width="106" height="5" rx="1" fill="#E6C258" />
      </motion.g>

      <motion.g
        style={{ x: leftHandX, y: leftHandY }}
        stroke="#062622"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <motion.g
          initial={{ rotate: -6 }}
          animate={{ rotate: isHovered || focusIdx === 1 ? 4 : [-3, 3, -3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '170px', originY: '108px' }}
        >
          <polygon points="158,108 170,97 182,108 182,120 158,120" fill="#E6C258" />
          <rect x="167" y="112" width="6" height="8" fill="#0A3D37" stroke="none" />
          <ellipse cx="184" cy="128" rx="9" ry="12" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <g transform="translate(182 128) rotate(12)">
            <circle cx="8" cy="10" r="10" fill="#FFFFFF" />
            <circle cx="8" cy="10" r="3.5" fill="#E6C258" />
            <path d="M 4 20 L 4 58 L 10 62 L 12 56 L 9 52 L 12 46 L 9 42 L 12 36 L 12 20 Z" fill="#FFFFFF" />
          </g>
        </motion.g>

        <path
          d="M 28 84 L 88 64 C 108 55, 132 42, 152 38 C 166 36, 174 44, 165 50 L 182 49 C 192 49, 194 59, 184 63 L 160 72 L 154 88 C 148 98, 128 100, 114 96 L 128 104 C 138 110, 134 120, 122 118 L 88 108 L 32 124 Z"
          fill="url(#tr-skin-l)"
        />
        <line x1="138" y1="54" x2="174" y2="50" strokeWidth="1.3" />
        <line x1="140" y1="64" x2="176" y2="62" strokeWidth="1.3" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: focusIdx === 0 ? -4 : 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
        stroke="#062622"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <rect x="330" y="96" width="84" height="108" rx="5" fill="#1B766B" />
        <rect x="336" y="102" width="72" height="96" rx="3" fill="#FBF9F4" />
        <path d="M 356 88 C 356 80, 388 80, 388 88 L 392 98 H 352 Z" fill="#E6C258" />
        <circle cx="372" cy="88" r="3" fill="#0A3D37" />

        {[114, 134, 154, 174].map((ry, idx) => (
          <g key={ry}>
            <rect x="344" y={ry} width="12" height="12" rx="2" fill="#EBF3F0" />
            {idx < 3 && (
              <path
                d={`M 346 ${ry + 6} L 349 ${ry + 9} L 354 ${ry + 3}`}
                fill="none"
                stroke="#0A3D37"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
            <rect x="362" y={ry + 1} width="38" height="4" rx="1.5" fill={idx === 2 ? '#E6C258' : '#1B766B'} stroke="none" />
            <rect x="362" y={ry + 8} width="26" height="3" rx="1.5" fill="#DCECE8" stroke="none" />
          </g>
        ))}

        <g transform="translate(364 196)">
          <rect x="0" y="0" width="38" height="36" rx="2" fill="#FFFFFF" />
          <polygon points="10,16 19,8 28,16 28,28 10,28" fill="#0A3D37" />
          <rect x="17" y="20" width="4" height="8" fill="#E6C258" stroke="none" />
        </g>
      </motion.g>

      <motion.g style={{ x: capX, y: capY }}>
        <motion.g
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: isHovered ? -4 : 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
          stroke="#062622"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M 352 54 V 74 C 352 82, 404 82, 404 74 V 54 Z" fill="#EBF3F0" />
          <polygon points="324,52 378,34 432,52 378,68" fill="#5BB7AD" />
          <line x1="378" y1="51" x2="344" y2="57" stroke="#E6C258" strokeWidth="1.6" />
          <line x1="344" y1="57" x2="344" y2="80" stroke="#E6C258" strokeWidth="1.8" />
          <polygon points="340,80 348,80 350,92 338,92" fill="#E6C258" />
        </motion.g>
      </motion.g>

      <g>
        <motion.g
          animate={{ scale: isHovered || focusIdx === 1 ? 1.07 : 1 }}
          transition={{ duration: 0.3 }}
          style={{ originX: '446px', originY: '84px' }}
        >
          <path d="M 446 84 V 62 A 22 22 0 0 0 424 84 Z" fill="#5BB7AD" stroke="#062622" strokeWidth="1.3" />
          <path d="M 446 84 H 468 A 22 22 0 0 1 446 106 Z" fill="#E6C258" stroke="#062622" strokeWidth="1.3" />
          <path d="M 424 84 A 22 22 0 0 0 446 106 V 84 Z" fill="#FFFFFF" stroke="#062622" strokeWidth="1.3" />
          <circle cx="446" cy="84" r="11" fill="#0A3D37" stroke="#5BB7AD" strokeWidth="1.3" />

          <motion.g
            initial={{ x: -6, y: 6 }}
            animate={{ x: isHovered || focusIdx === 1 ? 3 : 0, y: isHovered || focusIdx === 1 ? -3 : 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <polygon
              points="436,92 442,98 470,70 474,74 482,56 464,64 468,68"
              fill="#E6C258"
              stroke="#062622"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </motion.g>
        </motion.g>

        <motion.g style={{ x: rightHandX, y: rightHandY }}>
          <motion.g
            animate={{ x: focusIdx === 2 ? -6 : 0 }}
            transition={{ duration: 0.3 }}
            stroke="#062622"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path
              d="M 526 146 L 474 128 C 460 120, 444 106, 434 102 C 426 100, 424 108, 432 118 L 444 132 L 396 130 C 386 130, 384 140, 396 142 L 434 148 L 434 176 C 446 184, 464 184, 476 178 L 522 184 Z"
              fill="url(#tr-skin-r)"
            />
            <rect x="424" y="148" width="26" height="9" rx="4" fill="#F4CBA8" />
            <rect x="426" y="158" width="24" height="9" rx="4" fill="#F4CBA8" />
            <rect x="430" y="167" width="20" height="8" rx="4" fill="#F4CBA8" />
          </motion.g>
        </motion.g>
      </g>

      <g stroke="#062622" strokeWidth="1.4" strokeLinejoin="round">
        {[12, 20, 15, 26, 22].map((h, i) => (
          <motion.rect
            key={i}
            x={322 + i * 8}
            y={264 - h}
            width="5"
            height={h}
            rx="1"
            fill={i === 3 ? '#E6C258' : '#5BB7AD'}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.4, delay: 0.12 + i * 0.05 }}
            style={{ originY: '264px' }}
          />
        ))}
        <motion.path
          d="M 320 248 Q 340 222 362 246"
          fill="none"
          stroke="#E6C258"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        />

        <g fill="none" stroke="#96D3CC" strokeWidth="2.8">
          <path d="M 372 248 Q 372 264 388 264 Q 402 264 402 248 Z" fill="rgba(255,255,255,0.16)" />
          <path d="M 412 248 Q 412 264 426 264 Q 440 264 440 248 Z" fill="rgba(255,255,255,0.16)" />
          <path d="M 402 251 Q 407 247 412 251" strokeWidth="2.4" />
          <line x1="368" y1="248" x2="444" y2="248" stroke="#EBF3F0" strokeWidth="2" />
        </g>

        <line x1="464" y1="244" x2="464" y2="274" stroke="#E6C258" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M 464 210 C 446 210, 438 228, 444 244 C 450 250, 478 250, 484 244 C 490 228, 482 210, 464 210 Z"
          fill="#5BB7AD"
        />
        <path d="M 464 248 L 456 234 M 464 244 L 473 230" stroke="#062622" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export default function TrainersHeroDesktop() {
  const [focusIdx, setFocusIdx] = useState<number | null>(null)
  const [isSceneHovered, setIsSceneHovered] = useState(false)
  const [replayKey, setReplayKey] = useState(0)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  function handleScenePointerMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 14
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10
    pointerX.set(nx)
    pointerY.set(ny)
  }

  function handleScenePointerLeave() {
    setIsSceneHovered(false)
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section className="p-0">
      <div
        className="zh thz w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <div
          className="thb frh max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center"
        >
          <motion.div
            className="min-w-0 flex flex-col gap-[20px] items-start justify-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <p className="m-0">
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
            <p className="m-0 text-[clamp(18px,1.55cqw,20.5px)] leading-[1.56] text-[#E6DCC4] text-pretty max-w-[480px]">
              {hero.intro}
            </p>
            <div className="flex flex-wrap gap-[12px]">
              <Button href={hero.primaryCta.href} tone="gold">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} tone="ghost" arrow={false}>
                {hero.secondaryCta.label}
              </Button>
            </div>
            <p className="m-0 text-[15px] leading-[1.55] text-[#AEC5C3]">{hero.footnote}</p>
          </motion.div>

          <motion.div
            className="pvi min-w-0 text-[#FFFFFF]"
            role="group"
            aria-label={batchCard.ariaLabel}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          >
            <div
              onMouseEnter={() => setIsSceneHovered(true)}
              onMouseMove={handleScenePointerMove}
              onMouseLeave={handleScenePointerLeave}
              onClick={() => setReplayKey((prev) => prev + 1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setReplayKey((prev) => prev + 1)
                }
              }}
              aria-label={batchCard.ariaLabel}
              className="h-[248px] @[560px]/pg:h-[288px] cursor-pointer focus-visible:outline-none"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={replayKey}
                  initial={{ opacity: 0.2, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="w-full h-full"
                >
                  <TrainersScene
                    focusIdx={focusIdx}
                    isHovered={isSceneHovered}
                    pointerX={pointerX}
                    pointerY={pointerY}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-[10px] grid gap-[8px]">
              <ul className="list-none m-0 p-0 grid grid-cols-1 @[520px]/pg:grid-cols-3 gap-[8px]">
                {batchCard.metrics.map((m, idx) => {
                  const numericVal = /^\d+$/.test(String(m.value).trim()) ? Number(m.value) : null
                  const isFocused = focusIdx === idx
                  return (
                    <li key={m.label} className="min-w-0">
                      <button
                        type="button"
                        onMouseEnter={() => setFocusIdx(idx)}
                        onMouseLeave={() => setFocusIdx(null)}
                        onClick={() => {
                          setFocusIdx(idx)
                          setReplayKey((prev) => prev + 1)
                        }}
                        className={`w-full h-full box-border border-0 text-left cursor-pointer rounded-[4px] py-[10px] px-[12px] [transition:background-color_0.2s_ease,color_0.2s_ease] ${
                          isFocused
                            ? 'bg-[rgba(255,255,255,0.16)] text-[#FFFFFF]'
                            : 'bg-[rgba(255,255,255,0.07)] text-[#FFFFFF] hover:bg-[rgba(255,255,255,0.12)]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-[6px]">
                          <span className="text-[12.5px] leading-[1.25] font-semibold text-[#D9E3DF] truncate">
                            {m.label}
                          </span>
                          <span className="text-[12.5px] leading-[1.25] font-semibold flex-none tabular-nums">
                            <strong className="text-[#FFFFFF]">{numericVal !== null ? <NumberTicker value={numericVal} /> : m.value}</strong>
                            <span className="text-[#AEC5C3]">{m.total}</span>
                          </span>
                        </div>
                        <div
                          aria-hidden="true"
                          className="mt-[6px] h-[5px] rounded-[4px] overflow-hidden bg-[rgba(255,255,255,0.16)]"
                        >
                          <span
                            className={`block h-full rounded-[4px] ${
                              m.goldBar || isFocused ? 'bg-[#E6C258]' : 'bg-[#5BB7AD]'
                            }`}
                            style={{ width: m.percent }}
                          />
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div
                onMouseEnter={() => setFocusIdx(2)}
                onMouseLeave={() => setFocusIdx(null)}
                className="bg-[rgba(6,38,34,0.6)] text-[#FFFFFF] rounded-[4px] py-[10px] px-[14px] flex flex-wrap items-center justify-between gap-[8px]"
              >
                <span className="text-[13px] leading-[1.3] font-semibold text-[#E6C258]">
                  {batchCard.calloutLabel}
                </span>
                <span className="text-[14.5px] leading-[1.3] font-semibold text-[#FFFFFF]">
                  {batchCard.calloutText}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
