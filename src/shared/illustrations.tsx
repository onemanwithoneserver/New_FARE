import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { EASE, gold, greenDeep } from './theme'

const svgBase: CSSProperties = { display: 'block', width: '100%', height: 'auto' }

export function ResidentialIllustration() {
  const towerWindows = [
    { x: 58, y: 82, glow: true },
    { x: 78, y: 82, glow: false },
    { x: 98, y: 82, glow: true },
    { x: 58, y: 100, glow: false },
    { x: 78, y: 100, glow: true },
    { x: 98, y: 100, glow: false },
    { x: 58, y: 118, glow: true },
    { x: 78, y: 118, glow: true },
    { x: 98, y: 118, glow: false },
    { x: 58, y: 136, glow: false },
    { x: 78, y: 136, glow: true },
    { x: 98, y: 136, glow: true },
  ]
  const highRiseWindows = [
    { x: 158, y: 54, glow: true },
    { x: 180, y: 54, glow: false },
    { x: 202, y: 54, glow: true },
    { x: 158, y: 74, glow: false },
    { x: 180, y: 74, glow: true },
    { x: 202, y: 74, glow: false },
    { x: 158, y: 94, glow: true },
    { x: 180, y: 94, glow: true },
    { x: 202, y: 94, glow: true },
    { x: 158, y: 114, glow: false },
    { x: 180, y: 114, glow: true },
    { x: 202, y: 114, glow: false },
  ]
  return (
    <svg aria-hidden="true" viewBox="0 0 480 270" style={svgBase}>
      <defs>
        <linearGradient id="res-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0C4B44" />
          <stop offset="55%" stopColor="#08332E" />
          <stop offset="100%" stopColor="#051E1B" />
        </linearGradient>
        <radialGradient id="res-horizon" cx="68%" cy="46%" r="54%">
          <stop offset="0%" stopColor="rgba(230, 194, 88, 0.28)" />
          <stop offset="65%" stopColor="rgba(31, 122, 112, 0.12)" />
          <stop offset="100%" stopColor="rgba(6, 38, 34, 0)" />
        </radialGradient>
        <linearGradient id="res-ivory" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBF9F4" />
          <stop offset="100%" stopColor="#E9E1CD" />
        </linearGradient>
        <linearGradient id="res-pool" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#145A52" />
          <stop offset="50%" stopColor="#1F7A70" />
          <stop offset="100%" stopColor="#124D46" />
        </linearGradient>
      </defs>

      <rect width="480" height="270" fill="url(#res-sky)" />
      <rect width="480" height="270" fill="url(#res-horizon)" />

      <g opacity="0.22" stroke="#E6C258" strokeWidth="0.8">
        <line x1="0" y1="54" x2="480" y2="54" strokeDasharray="3 9" />
        <line x1="0" y1="210" x2="480" y2="210" />
      </g>

      <motion.circle
        cx="388"
        cy="66"
        r="34"
        fill="none"
        stroke="rgba(230,194,88,0.28)"
        strokeWidth="1.2"
        strokeDasharray="4 6"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '388px 66px' }}
      />
      <circle cx="388" cy="66" r="18" fill="rgba(230,194,88,0.22)" stroke={gold} strokeWidth="1.2" />
      <circle cx="388" cy="66" r="9" fill={gold} />

      <g>
        <rect x="44" y="64" width="84" height="146" rx="4" fill="#0E5149" stroke="#5BB7AD" strokeWidth="1.2" />
        <rect x="52" y="54" width="68" height="10" rx="2" fill="#176B61" />
        <rect x="44" y="64" width="84" height="4" fill={gold} />
        {towerWindows.map((win, idx) => (
          <motion.rect
            key={`tw-${idx}`}
            x={win.x}
            y={win.y}
            width="14"
            height="10"
            rx="2"
            fill={win.glow ? gold : 'rgba(110, 197, 188, 0.36)'}
            animate={win.glow ? { opacity: [0.65, 1, 0.65] } : undefined}
            transition={{ duration: 3 + (idx % 3), repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </g>

      <g>
        <rect x="142" y="34" width="94" height="176" rx="4" fill="url(#res-ivory)" stroke={gold} strokeWidth="1.4" />
        <rect x="152" y="24" width="74" height="10" rx="2" fill="#0A3D37" stroke={gold} strokeWidth="1" />
        <rect x="142" y="34" width="94" height="5" fill={gold} />
        <circle cx="164" cy="24" r="5" fill="#1F7A70" />
        <circle cx="174" cy="23" r="4" fill="#5BB7AD" />
        <circle cx="212" cy="24" r="5" fill="#1F7A70" />
        {highRiseWindows.map((win, idx) => (
          <motion.rect
            key={`hw-${idx}`}
            x={win.x}
            y={win.y}
            width="16"
            height="12"
            rx="2"
            fill={win.glow ? '#0A3D37' : '#248A6E'}
            fillOpacity={win.glow ? 0.92 : 0.72}
            animate={win.glow ? { fill: ['#0A3D37', '#1B766B', '#0A3D37'] } : undefined}
            transition={{ duration: 4.2, delay: idx * 0.25, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        <rect x="154" y="138" width="70" height="72" rx="4" fill="#0A3D37" />
        <rect x="162" y="146" width="54" height="10" rx="2" fill="rgba(230,194,88,0.24)" />
        <rect x="168" y="170" width="42" height="40" rx="2" fill={gold} fillOpacity="0.88" />
        <rect x="176" y="178" width="26" height="32" rx="2" fill="#072D28" />
      </g>

      <g transform="translate(248 112)">
        <rect x="0" y="24" width="194" height="74" rx="6" fill="#0D4B43" stroke={gold} strokeWidth="1.4" />
        <rect x="-8" y="18" width="210" height="10" rx="4" fill="url(#res-ivory)" />
        <rect x="14" y="0" width="112" height="22" rx="4" fill="url(#res-ivory)" />
        <rect x="24" y="6" width="42" height="12" rx="2" fill="#1B766B" />
        <rect x="74" y="6" width="42" height="12" rx="2" fill={gold} />

        <rect x="16" y="40" width="78" height="46" rx="4" fill="#145D54" stroke="#5BB7AD" strokeWidth="1.2" />
        <motion.rect
          x="22"
          y="46"
          width="66"
          height="34"
          rx="2"
          fill="#E6C258"
          animate={{ fillOpacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <line x1="55" y1="40" x2="55" y2="86" stroke="#FBF9F4" strokeWidth="1.6" />

        <rect x="108" y="40" width="70" height="58" rx="4" fill="#093630" stroke={gold} strokeWidth="1.2" />
        <rect x="118" y="50" width="50" height="48" rx="3" fill="#FBF9F4" fillOpacity="0.92" />
        <rect x="128" y="58" width="30" height="40" rx="2" fill="#0A3D37" />
      </g>

      <g>
        <rect x="0" y="210" width="480" height="60" fill="#072D28" />
        <path d="M 164 210 L 214 210 L 252 270 L 128 270 Z" fill="url(#res-ivory)" opacity="0.92" />
        <rect x="260" y="220" width="188" height="32" rx="6" fill="url(#res-pool)" stroke="#5BB7AD" strokeWidth="1" />
        <motion.line
          x1="280"
          y1="232"
          x2="352"
          y2="232"
          stroke={gold}
          strokeOpacity="0.58"
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={{ x1: [274, 294, 274], x2: [344, 366, 344] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.line
          x1="340"
          y1="242"
          x2="424"
          y2="242"
          stroke="#D9F0EC"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
          animate={{ x1: [346, 326, 346], x2: [428, 410, 428] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      <g>
        <circle cx="30" cy="204" r="18" fill="#176B61" />
        <circle cx="48" cy="212" r="13" fill="#248A6E" />
        <circle cx="132" cy="208" r="12" fill="#1F7A70" />
        <circle cx="242" cy="208" r="14" fill="#1F7A70" />
        <circle cx="452" cy="198" r="20" fill="#176B61" />
        <circle cx="436" cy="210" r="13" fill="#5BB7AD" fillOpacity="0.72" />
      </g>

      <motion.rect
        x="24"
        y="24"
        width="10"
        height="10"
        rx="2"
        fill="none"
        stroke={gold}
        strokeWidth="1.4"
        animate={{ rotate: [0, 90, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '29px 29px' }}
      />
    </svg>
  )
}

export function PlottedIllustration() {
  const plots = [
    { x: 24, y: 20, w: 84, h: 50, fill: '#0F524A', stroke: '#5BB7AD', label: 'OPEN' },
    { x: 120, y: 20, w: 80, h: 50, fill: '#145D54', stroke: gold, label: 'VILLA' },
    { x: 212, y: 20, w: 84, h: 50, fill: '#FBF9F4', stroke: gold, label: 'GATED' },
  ]
  return (
    <svg aria-hidden="true" viewBox="0 0 320 120" style={svgBase}>
      <defs>
        <linearGradient id="ill-bg-plot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B4740" />
          <stop offset="100%" stopColor="#062723" />
        </linearGradient>
      </defs>
      <rect width="320" height="120" rx="8" fill="url(#ill-bg-plot)" />
      <path d="M12 84h296M114 12v96M206 12v96" stroke="rgba(230,194,88,0.18)" strokeWidth="5" strokeLinecap="round" />
      <path d="M12 84h296" stroke="rgba(230,194,88,0.55)" strokeWidth="1.2" strokeDasharray="6 5" />

      {plots.map((plot, idx) => (
        <motion.g
          key={plot.label}
          animate={{ y: [0, idx === 1 ? -3 : -1.5, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: idx * 0.4, ease: 'easeInOut' }}
        >
          <rect
            x={plot.x}
            y={plot.y}
            width={plot.w}
            height={plot.h}
            rx="6"
            fill={plot.fill}
            stroke={plot.stroke}
            strokeWidth="1.3"
          />
          <circle cx={plot.x + 8} cy={plot.y + 8} r="2.2" fill={gold} />
          <circle cx={plot.x + plot.w - 8} cy={plot.y + 8} r="2.2" fill={gold} />
          <circle cx={plot.x + 8} cy={plot.y + plot.h - 8} r="2.2" fill={gold} />
          <circle cx={plot.x + plot.w - 8} cy={plot.y + plot.h - 8} r="2.2" fill={gold} />
          <rect
            x={plot.x + 16}
            y={plot.y + 18}
            width={plot.w - 32}
            height="14"
            rx="3"
            fill={idx === 2 ? 'rgba(10,61,55,0.1)' : 'rgba(255,255,255,0.12)'}
          />
          <text
            x={plot.x + plot.w / 2}
            y={plot.y + 28.5}
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="0.06em"
            fill={idx === 2 ? greenDeep : '#F5DC89'}
            fontFamily="'Figtree', sans-serif"
          >
            {plot.label}
          </text>
        </motion.g>
      ))}

      <rect x="24" y="94" width="84" height="14" rx="4" fill="rgba(255,255,255,0.08)" />
      <rect x="120" y="94" width="80" height="14" rx="4" fill="rgba(230,194,88,0.22)" />
      <rect x="212" y="94" width="84" height="14" rx="4" fill="rgba(91,183,173,0.2)" />
      <motion.circle
        cy="84"
        r="3.5"
        fill={gold}
        animate={{ cx: [26, 294, 26] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}

export function CommercialIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 120" style={svgBase}>
      <defs>
        <linearGradient id="ill-bg-comm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A3F39" />
          <stop offset="100%" stopColor="#062521" />
        </linearGradient>
      </defs>
      <rect width="320" height="120" rx="8" fill="url(#ill-bg-comm)" />
      <rect x="0" y="98" width="320" height="22" fill="rgba(230,194,88,0.12)" />

      <g>
        <rect x="30" y="42" width="68" height="56" rx="6" fill="#0F524A" stroke="#5BB7AD" strokeWidth="1.2" />
        <rect x="40" y="52" width="48" height="6" rx="2" fill="#6EC5BC" fillOpacity="0.85" />
        <rect x="40" y="64" width="36" height="5" rx="2" fill="rgba(255,255,255,0.45)" />
        <rect x="40" y="75" width="42" height="5" rx="2" fill="rgba(255,255,255,0.35)" />
        <rect x="48" y="86" width="32" height="12" rx="2" fill={gold} fillOpacity="0.85" />
      </g>

      <g>
        <rect x="110" y="16" width="100" height="82" rx="6" fill="#FBF9F4" stroke={gold} strokeWidth="1.5" />
        <rect x="120" y="24" width="80" height="7" rx="3" fill={greenDeep} />
        <g fill="#176B61">
          <rect x="120" y="38" width="22" height="9" rx="2" />
          <rect x="149" y="38" width="22" height="9" rx="2" />
          <rect x="178" y="38" width="22" height="9" rx="2" />
          <rect x="120" y="52" width="22" height="9" rx="2" />
          <motion.rect
            x="149"
            y="52"
            width="22"
            height="9"
            rx="2"
            fill={gold}
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <rect x="178" y="52" width="22" height="9" rx="2" />
          <rect x="120" y="66" width="22" height="9" rx="2" />
          <rect x="149" y="66" width="22" height="9" rx="2" />
          <rect x="178" y="66" width="22" height="9" rx="2" />
        </g>
        <rect x="144" y="82" width="32" height="16" rx="3" fill={greenDeep} />
      </g>

      <g>
        <rect x="222" y="50" width="68" height="48" rx="6" fill="#0F524A" stroke={gold} strokeWidth="1.2" />
        <rect x="232" y="60" width="48" height="11" rx="3" fill="rgba(230,194,88,0.22)" />
        <text x="256" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fill="#F5DC89" fontFamily="'Figtree', sans-serif">
          RETAIL
        </text>
        <rect x="236" y="79" width="40" height="19" rx="3" fill="rgba(255,255,255,0.12)" />
      </g>
    </svg>
  )
}

export function ReitsIllustration() {
  const bars = [
    { x: 28, h: 28, fill: '#5BB7AD' },
    { x: 64, h: 42, fill: '#6EC5BC' },
    { x: 100, h: 56, fill: '#E6C258' },
    { x: 136, h: 72, fill: '#FBF9F4' },
  ]
  return (
    <svg aria-hidden="true" viewBox="0 0 320 120" style={svgBase}>
      <defs>
        <linearGradient id="ill-bg-reits" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#104F48" />
          <stop offset="100%" stopColor="#072D28" />
        </linearGradient>
      </defs>
      <rect width="320" height="120" rx="8" fill="url(#ill-bg-reits)" />

      <g stroke="rgba(255,255,255,0.12)" strokeWidth="1">
        <path d="M22 96h150" />
        <path d="M22 72h150" strokeDasharray="3 4" />
        <path d="M22 48h150" strokeDasharray="3 4" />
        <path d="M22 24h150" strokeDasharray="3 4" />
      </g>

      {bars.map((bar, idx) => (
        <motion.rect
          key={bar.x}
          x={bar.x}
          width="24"
          rx="4"
          fill={bar.fill}
          animate={{
            height: [bar.h * 0.85, bar.h, bar.h * 0.88],
            y: [96 - bar.h * 0.85, 96 - bar.h, 96 - bar.h * 0.88],
          }}
          transition={{ duration: 2.6, repeat: Infinity, delay: idx * 0.25, ease: 'easeInOut' }}
        />
      ))}

      <path d="M40 62L76 48L112 34L148 18" fill="none" stroke={gold} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <motion.circle
        cx="148"
        cy="18"
        r="4.5"
        fill={gold}
        animate={{ scale: [1, 1.35, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: EASE }}
        style={{ transformOrigin: '148px 18px' }}
      />

      <g transform="translate(248 60)">
        <motion.circle
          cx="0"
          cy="0"
          r="38"
          fill="none"
          stroke="rgba(230,194,88,0.28)"
          strokeWidth="1.2"
          strokeDasharray="4 5"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '0px 0px' }}
        />
        <path d="M0 0V-30A30 30 0 1 0 30 0H0Z" fill="#0B423B" stroke="#5BB7AD" strokeWidth="1.2" />
        <path d="M0 0L-26 15A30 30 0 0 0 30 0H0Z" fill="#1F7A70" />
        <path d="M4 -4V-32A28 28 0 0 1 32 -4H4Z" fill={gold} />
        <circle cx="0" cy="0" r="12" fill="#FBF9F4" />
      </g>
    </svg>
  )
}
