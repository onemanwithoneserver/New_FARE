import { ChatsCircle, Clock, FileText, MapPin, VideoCamera } from '@phosphor-icons/react'
import { AnimatePresence, motion, type MotionValue, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import { AnimatedShinyPill, BlurText } from '../../../../shared/AnimatedUI'
import { EASE } from '../../../../shared/theme'
import { Button } from '../../../../shared/ui'
import { hero, topics } from './data'

const topicIcons = [MapPin, FileText, ChatsCircle, VideoCamera]

type SceneProps = {
  isHovered: boolean
  shiftX: MotionValue<number>
  shiftY: MotionValue<number>
}

function LocationScene({ isHovered, shiftX, shiftY }: SceneProps) {
  const skyX = useTransform(shiftX, (v) => v * 0.35)
  const skyY = useTransform(shiftY, (v) => v * 0.35)
  const pinX = useTransform(shiftX, (v) => v * 0.9)
  const pinY = useTransform(shiftY, (v) => v * 0.9)

  return (
    <svg viewBox="0 0 520 310" preserveAspectRatio="xMidYMid meet" className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id="loc-pin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EF5347" />
          <stop offset="58%" stopColor="#D6362C" />
          <stop offset="100%" stopColor="#9E1F18" />
        </linearGradient>
        <linearGradient id="loc-map-l" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A8A7B" />
          <stop offset="100%" stopColor="#1A685C" />
        </linearGradient>
        <linearGradient id="loc-map-d" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#217467" />
          <stop offset="100%" stopColor="#14554B" />
        </linearGradient>
      </defs>

      <ellipse cx="260" cy="276" rx="224" ry="12" fill="rgba(91,183,173,0.12)" />

      <motion.g
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <path
          d="M 28 156 L 146 130 L 260 156 L 374 130 L 492 156 L 474 260 L 368 232 L 260 270 L 152 232 L 46 260 Z"
          fill="#FFFFFF"
          stroke="#082E29"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        <polygon points="44,162 146,140 152,226 56,250" fill="url(#loc-map-l)" stroke="#082E29" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="146,140 260,164 260,260 152,226" fill="url(#loc-map-d)" stroke="#082E29" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="260,164 374,140 368,226 260,260" fill="url(#loc-map-l)" stroke="#082E29" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="374,140 476,162 464,250 368,226" fill="url(#loc-map-d)" stroke="#082E29" strokeWidth="1.6" strokeLinejoin="round" />

        <path
          d="M 52 222 L 106 196 L 149 204 L 210 174 L 260 186 L 316 170 L 372 184 L 468 208"
          fill="none"
          stroke="#5BB7AD"
          strokeWidth="11"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M 52 222 L 106 196 L 149 204 L 210 174 L 260 186 L 316 170 L 372 184 L 468 208"
          fill="none"
          stroke="#082E29"
          strokeWidth="1.4"
          strokeLinejoin="round"
          opacity="0.35"
        />

        <path
          d="M 62 242 L 152 216 L 228 228 L 260 212 L 320 218 L 370 198 L 462 224"
          fill="none"
          stroke="#E6C258"
          strokeWidth="9"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M 260 212 L 308 242 L 368 226"
          fill="none"
          stroke="#E6C258"
          strokeWidth="7"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        <polygon points="382,214 434,226 428,238 378,226" fill="#F2B84B" stroke="#082E29" strokeWidth="1.2" />

        <line x1="146" y1="140" x2="152" y2="226" stroke="rgba(6,38,34,0.22)" strokeWidth="2" />
        <line x1="260" y1="164" x2="260" y2="260" stroke="rgba(6,38,34,0.25)" strokeWidth="2" />
        <line x1="374" y1="140" x2="368" y2="226" stroke="rgba(6,38,34,0.22)" strokeWidth="2" />
      </motion.g>

      <motion.g style={{ x: skyX, y: skyY }}>
        <motion.g
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          stroke="#082E29"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
        <polygon points="74,98 104,92 104,158 74,162" fill="#CBE3EC" />
        <polygon points="104,92 118,98 118,155 104,158" fill="#77B1C4" />
        {[106, 117, 128, 139].map((wy) => (
          <line key={wy} x1="81" y1={wy} x2="97" y2={wy - 3} strokeWidth="1.8" />
        ))}

        <polygon points="110,58 142,50 142,146 110,152" fill="#F2C044" />
        <polygon points="142,50 156,57 156,144 142,146" fill="#C79124" />
        <line x1="120" y1="68" x2="120" y2="138" strokeWidth="2" />
        <line x1="131" y1="65" x2="131" y2="135" strokeWidth="2" />

        <polygon points="366,70 398,62 398,144 366,148" fill="#2A809C" />
        <polygon points="398,62 412,68 412,146 398,144" fill="#185469" />
        <line x1="382" y1="48" x2="382" y2="66" strokeWidth="2.2" />
        {[78, 90, 102, 114, 126].map((wy) => (
          <line key={wy} x1="373" y1={wy} x2="391" y2={wy - 4} stroke="#EBF6F9" strokeWidth="2" />
        ))}

        <polygon points="402,102 420,86 438,100 438,156 402,152" fill="#F2C044" />
        <polygon points="438,100 452,106 452,158 438,156" fill="#C79124" />
        {[110, 122, 134].map((wy) => (
          <g key={wy} fill="#082E29" stroke="none">
            <rect x="409" y={wy} width="6" height="6" />
            <rect x="421" y={wy} width="6" height="6" />
          </g>
        ))}

        <line x1="60" y1="134" x2="60" y2="164" strokeWidth="2.2" />
        <circle cx="60" cy="126" r="13" fill="#4BAE86" />
        <line x1="166" y1="120" x2="166" y2="146" strokeWidth="2.2" />
        <circle cx="166" cy="113" r="10.5" fill="#6EC49D" />

        <line x1="464" y1="136" x2="464" y2="164" strokeWidth="2.2" />
        <polygon points="464,102 450,142 478,142" fill="#4BAE86" />

        <line x1="82" y1="210" x2="82" y2="236" strokeWidth="2" />
        <polygon points="82,180 70,214 94,214" fill="#3B9A77" />
        <line x1="64" y1="226" x2="64" y2="244" strokeWidth="2" />
        <circle cx="64" cy="218" r="11" fill="#6EC49D" />
        </motion.g>
      </motion.g>

      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.16 }}
      >
        <g transform="translate(88 182)">
          <rect x="2" y="10" width="28" height="12" rx="4" fill="#D94136" stroke="#082E29" strokeWidth="1.8" />
          <polygon points="7,10 12,3 22,3 26,10" fill="#F2F7F6" stroke="#082E29" strokeWidth="1.6" />
          <circle cx="9" cy="22" r="3.5" fill="#082E29" />
          <circle cx="23" cy="22" r="3.5" fill="#082E29" />
        </g>

        <g transform="translate(388 176)">
          <rect x="0" y="6" width="32" height="14" rx="4" fill="#D94136" stroke="#082E29" strokeWidth="1.8" />
          <polygon points="22,6 28,9 30,15 22,15" fill="#F2F7F6" stroke="#082E29" strokeWidth="1.4" />
          <circle cx="8" cy="20" r="3.5" fill="#082E29" />
          <circle cx="25" cy="20" r="3.5" fill="#082E29" />
        </g>

        <g transform="translate(394 198)">
          <rect x="0" y="8" width="28" height="11" rx="4" fill="#3D94B8" stroke="#082E29" strokeWidth="1.8" />
          <polygon points="5,8 10,2 20,2 24,8" fill="#E8F5F8" stroke="#082E29" strokeWidth="1.6" />
          <circle cx="8" cy="19" r="3.2" fill="#082E29" />
          <circle cx="21" cy="19" r="3.2" fill="#082E29" />
        </g>
      </motion.g>

      <g>
        <motion.path
          d="M 88 228 C 122 226, 146 202, 180 206 L 222 214"
          fill="none"
          stroke="#082E29"
          strokeWidth="15"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.72, delay: 0.14, ease: EASE }}
        />
        <motion.path
          d="M 88 228 C 122 226, 146 202, 180 206 L 222 214"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.72, delay: 0.14, ease: EASE }}
        />
        <motion.path
          d="M 92 228 C 124 226, 146 202, 180 206 L 218 213"
          fill="none"
          stroke="#D94136"
          strokeWidth="3.5"
          strokeDasharray="7 7"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.78, delay: 0.18, ease: EASE }}
        />
        <motion.circle
          cx="88"
          cy="228"
          r="5"
          fill="#D94136"
          stroke="#FFFFFF"
          strokeWidth="2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.28, delay: 0.14 }}
        />
        <motion.polygon
          points="217,203 240,217 213,224"
          fill="#FFFFFF"
          stroke="#082E29"
          strokeWidth="2.2"
          strokeLinejoin="round"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28, delay: 0.62 }}
        />
      </g>

      <motion.g style={{ x: pinX, y: pinY }}>
        <motion.g
          initial={{ y: -26, opacity: 0 }}
          animate={{ y: isHovered ? -8 : 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
        >
          <motion.circle
            cx="260"
            cy="196"
            r="26"
            fill="none"
            stroke="#D94136"
            strokeWidth="2"
            animate={{ scale: [0.75, 1.35], opacity: [0.55, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
            style={{ originX: '260px', originY: '196px' }}
          />
          <motion.ellipse
            cx="260"
            cy="196"
            rx="24"
            ry="7"
            fill="rgba(8,46,41,0.3)"
            animate={{ scale: isHovered ? 0.85 : 1 }}
            transition={{ duration: 0.25 }}
          />
          <path
            d="M 260 22 C 222 22, 192 52, 192 90 C 192 136, 260 194, 260 194 C 260 194, 328 136, 328 90 C 328 52, 298 22, 260 22 Z"
            fill="url(#loc-pin-grad)"
            stroke="#082E29"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M 205 84 C 205 56, 224 36, 250 32"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="260" cy="88" r="32" fill="#FFFFFF" stroke="#082E29" strokeWidth="2.8" />
          <circle cx="260" cy="88" r="22" fill="#D4EDE9" />
        </motion.g>
      </motion.g>
    </svg>
  )
}

function ApprovalsScene({ isHovered, shiftX, shiftY }: SceneProps) {
  const fgX = useTransform(shiftX, (v) => v * 0.7)
  const fgY = useTransform(shiftY, (v) => v * 0.7)

  return (
    <svg viewBox="0 0 520 310" preserveAspectRatio="xMidYMid meet" className="w-full h-full block" aria-hidden="true">
      <path
        d="M 62 268 C 24 210, 40 96, 114 68 C 176 44, 232 70, 282 50 C 344 26, 424 40, 464 100 C 498 152, 488 228, 456 268 Z"
        fill="rgba(91,183,173,0.12)"
      />

      <motion.g
        fill="rgba(255,255,255,0.18)"
        stroke="#5BB7AD"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        animate={{ x: [-4, 4, -4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M 164 56 C 164 46, 176 40, 186 44 C 192 34, 208 35, 214 47 C 224 48, 226 61, 214 64 L 170 64 C 160 64, 158 56, 164 56 Z" />
        <path d="M 326 48 C 326 36, 340 30, 352 34 C 360 22, 378 24, 384 37 C 396 38, 398 52, 384 56 L 334 56 C 322 56, 320 48, 326 48 Z" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1, rotate: [-1, 1, -1] }}
        transition={{
          opacity: { duration: 0.45, ease: EASE },
          rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ originX: '140px', originY: '216px' }}
        fill="#399E90"
      >
        <path d="M 122 216 C 84 170, 82 104, 108 62 C 144 98, 156 168, 138 216 Z" />
        <line x1="112" y1="84" x2="128" y2="208" stroke="#DDF0EC" strokeWidth="1.6" />
        <path d="M 162 206 C 134 152, 138 88, 172 48 C 204 90, 210 156, 186 206 Z" fill="#2A8073" />
        <line x1="172" y1="74" x2="178" y2="198" stroke="#DDF0EC" strokeWidth="1.6" />
        <path d="M 412 232 C 430 194, 456 164, 484 152 C 470 192, 448 220, 424 236 Z" fill="#399E90" />
        <path d="M 94 238 C 72 212, 50 196, 26 190 C 40 218, 60 234, 84 244 Z" fill="#2A8073" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
      >
        <circle cx="260" cy="30" r="14" fill="#9E3824" />
        <polygon points="196,68 260,38 324,68" fill="#D96846" />
        <polygon points="212,66 260,44 308,66" fill="#C45336" />
        <circle cx="260" cy="57" r="4.5" fill="#FBF9F4" />
        <rect x="202" y="68" width="116" height="8" rx="1" fill="#FBF9F4" stroke="#183446" strokeWidth="1.2" />
        {[214, 252, 290].map((cx) => (
          <g key={cx}>
            <rect x={cx} y="76" width="16" height="58" fill="#C45336" />
            <rect x={cx - 3} y="76" width="22" height="5" rx="1" fill="#E07257" />
            <line x1={cx + 5} y1="84" x2={cx + 5} y2="128" stroke="#9E3824" strokeWidth="1.5" />
            <line x1={cx + 11} y1="84" x2={cx + 11} y2="128" stroke="#9E3824" strokeWidth="1.5" />
          </g>
        ))}
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.12, ease: EASE }}
      >
        <rect x="110" y="238" width="88" height="20" rx="3" fill="#10364D" />
        <rect x="118" y="218" width="84" height="20" rx="3" fill="#1F6A8C" />
        <rect x="126" y="222" width="68" height="12" rx="1" fill="#FBF9F4" />
        <rect x="112" y="198" width="86" height="20" rx="3" fill="#D95D3F" />
        <rect x="120" y="202" width="14" height="12" fill="#E6C258" />
        <rect x="116" y="180" width="76" height="18" rx="3" fill="#18516E" />
        <rect x="124" y="184" width="60" height="10" rx="1" fill="#FBF9F4" />
      </motion.g>

      <g>
        <circle cx="206" cy="238" r="22" fill="#10364D" />
        <path d="M 206 238 V 216 A 22 22 0 0 1 228 238 Z" fill="#D95D3F" />
        <path d="M 206 238 H 228 A 22 22 0 0 1 206 260 Z" fill="#5BB7AD" />
        <circle cx="206" cy="238" r="10" fill="#F2EAD9" />
      </g>

      <g>
        <line x1="380" y1="62" x2="380" y2="178" stroke="#EBF3F0" strokeWidth="3.5" strokeLinecap="round" />
        <motion.g
          animate={{ rotate: isHovered ? [-4, 2, 0] : [-6, 0] }}
          transition={{ duration: 0.75, ease: EASE }}
          style={{ originX: '380px', originY: '74px' }}
        >
          <path d="M 336 78 Q 380 62 424 78" fill="none" stroke="#EBF3F0" strokeWidth="3" strokeLinecap="round" />
          <line x1="336" y1="78" x2="324" y2="118" stroke="#96D3CC" strokeWidth="1.5" />
          <line x1="336" y1="78" x2="348" y2="118" stroke="#96D3CC" strokeWidth="1.5" />
          <path d="M 318 118 H 354 A 18 12 0 0 1 318 118 Z" fill="#5BB7AD" />
          <line x1="424" y1="78" x2="412" y2="118" stroke="#96D3CC" strokeWidth="1.5" />
          <line x1="424" y1="78" x2="436" y2="118" stroke="#96D3CC" strokeWidth="1.5" />
          <path d="M 406 118 H 442 A 18 12 0 0 1 406 118 Z" fill="#5BB7AD" />
        </motion.g>
      </g>

      <g>
        {[248, 237, 226, 215].map((cy, idx) => (
          <ellipse
            key={cy}
            cx="374"
            cy={cy}
            rx="32"
            ry="7"
            fill={idx % 2 === 0 ? '#E6C258' : '#CFA234'}
            stroke="#9C741A"
            strokeWidth="1"
          />
        ))}
        <rect x="316" y="246" width="66" height="12" rx="6" fill="#E07257" stroke="#A83E26" strokeWidth="1.2" />
      </g>

      <motion.g
        style={{ x: fgX, y: fgY }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: isHovered ? 1.04 : 1 }}
        transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
      >
        <path d="M 260 110 L 314 130 V 182 C 314 220, 260 250, 260 250 C 260 250, 206 220, 206 182 V 130 Z" fill="#17516E" />
        <path d="M 260 120 L 304 137 V 181 C 304 213, 260 239, 260 239 C 260 239, 216 213, 216 181 V 137 Z" fill="#236F91" />
        <rect x="224" y="248" width="72" height="10" rx="4" fill="#10364D" />
        <line x1="260" y1="138" x2="260" y2="210" stroke="#E6C258" strokeWidth="4" strokeLinecap="round" />
        <rect x="242" y="208" width="36" height="7" rx="3" fill="#E6C258" />
        <line x1="230" y1="150" x2="290" y2="150" stroke="#E6C258" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="230" y1="150" x2="222" y2="180" stroke="#FBF4DC" strokeWidth="1.4" />
        <line x1="230" y1="150" x2="238" y2="180" stroke="#FBF4DC" strokeWidth="1.4" />
        <path d="M 218 180 H 242 A 12 8 0 0 1 218 180 Z" fill="#E6C258" />
        <line x1="290" y1="150" x2="282" y2="180" stroke="#FBF4DC" strokeWidth="1.4" />
        <line x1="290" y1="150" x2="298" y2="180" stroke="#FBF4DC" strokeWidth="1.4" />
        <path d="M 278 180 H 302 A 12 8 0 0 1 278 180 Z" fill="#E6C258" />
      </motion.g>

      <motion.g
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: isHovered ? 1.08 : 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 16, delay: 0.22 }}
        style={{ originX: '374px', originY: '154px' }}
      >
        <circle cx="374" cy="154" r="24" fill="#E6C258" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="374" cy="154" r="19" fill="none" stroke="#FFF4CC" strokeWidth="1.4" />
        <path d="M 364 154 L 371 162 L 386 146" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      <g>
        <path d="M 79 132 C 66 132, 60 144, 62 162 C 62 172, 64 176, 67 178 L 91 178 C 94 174, 96 164, 95 152 C 95 138, 88 132, 79 132 Z" fill="#182B49" />
        <circle cx="79" cy="146" r="7.5" fill="#F2B89B" />
        <path d="M 70 142 C 74 136, 84 136, 87 144 C 83 140, 75 140, 70 142 Z" fill="#182B49" />
        <path d="M 66 159 C 60 162, 54 176, 56 190 L 66 196 L 68 182" fill="#1D6794" />
        <path d="M 90 159 C 98 164, 102 182, 114 192" fill="none" stroke="#1D6794" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="115" cy="193" r="3" fill="#F2B89B" />
        <path d="M 66 158 L 92 158 L 90 198 L 66 198 Z" fill="#1D6794" />
        <polygon points="73,158 85,158 81,182 76,182" fill="#FFFFFF" />
        <path d="M 67 196 L 91 196 L 95 224 L 64 224 Z" fill="#15283C" />
        <path d="M 70 224 L 77 224 L 75 256 L 68 256 Z" fill="#F2B89B" />
        <path d="M 81 224 L 88 224 L 91 256 L 84 256 Z" fill="#F2B89B" />
        <path d="M 65 256 H 76 L 74 261 H 64 Z" fill="#15283C" />
        <path d="M 84 256 H 96 L 94 261 H 84 Z" fill="#15283C" />
      </g>

      <g>
        <path d="M 339 148 C 349 142, 365 148, 366 164 C 357 167, 348 163, 342 157 Z" fill="#182B49" />
        <circle cx="332" cy="154" r="7.5" fill="#F2B89B" />
        <path d="M 323 151 C 326 142, 340 142, 341 153 C 335 148, 327 148, 323 151 Z" fill="#182B49" />
        <path d="M 324 166 C 314 170, 304 166, 296 158" fill="none" stroke="#D94B38" strokeWidth="6" strokeLinecap="round" />
        <circle cx="294" cy="157" r="3" fill="#F2B89B" />
        <path d="M 324 165 H 344 L 352 200 H 320 Z" fill="#D94B38" />
        <path d="M 320 200 H 348 L 350 226 H 316 Z" fill="#15283C" />
        <path d="M 322 226 L 329 226 L 322 256 L 315 256 Z" fill="#F2B89B" />
        <path d="M 336 226 L 343 226 L 346 256 L 339 256 Z" fill="#F2B89B" />
        <path d="M 310 256 H 323 L 321 261 H 310 Z" fill="#15283C" />
        <path d="M 338 256 H 350 L 348 261 H 338 Z" fill="#15283C" />
      </g>

      <g>
        <circle cx="432" cy="136" r="8.5" fill="#F2B89B" />
        <path d="M 422 135 C 422 122, 444 122, 442 137 C 436 131, 427 131, 422 135 Z" fill="#182B49" />
        <path d="M 416 149 H 448 L 452 202 H 412 Z" fill="#174E78" />
        <polygon points="427,149 437,149 434,178 430,178" fill="#FFFFFF" />
        <line x1="432" y1="150" x2="432" y2="176" stroke="#D94B38" strokeWidth="2.8" />
        <path d="M 415 151 L 404 178 L 410 194" fill="none" stroke="#174E78" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 449 151 L 460 178 L 454 194" fill="none" stroke="#174E78" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 414 202 L 430 202 L 424 256 L 412 256 Z" fill="#15283C" />
        <path d="M 434 202 L 450 202 L 452 256 L 440 256 Z" fill="#15283C" />
        <path d="M 404 256 H 425 L 424 261 H 404 Z" fill="#101D2B" />
        <path d="M 440 256 H 460 L 458 261 H 440 Z" fill="#101D2B" />
      </g>

      <rect x="46" y="258" width="428" height="10" rx="5" fill="#5BB7AD" />
    </svg>
  )
}

function SalesPitchScene({ isHovered, shiftX, shiftY }: SceneProps) {
  const dashX = useTransform(shiftX, (v) => v * 0.65)
  const dashY = useTransform(shiftY, (v) => v * 0.65)

  return (
    <svg viewBox="0 0 520 310" preserveAspectRatio="xMidYMid meet" className="w-full h-full block" aria-hidden="true">
      <motion.g
        fill="rgba(255,255,255,0.16)"
        stroke="#5BB7AD"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        animate={{ x: [-5, 5, -5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M 50 90 C 50 80, 62 74, 72 78 C 78 68, 94 68, 100 80 C 110 80, 112 94, 100 96 L 56 96 C 46 96, 44 90, 50 90 Z" />
        <path d="M 404 66 C 404 54, 418 48, 430 52 C 438 40, 458 42, 464 56 C 476 58, 478 72, 464 76 L 412 76 C 400 76, 398 66, 404 66 Z" />
      </motion.g>

      <ellipse cx="114" cy="264" rx="58" ry="9" fill="rgba(91,183,173,0.16)" />
      <ellipse cx="352" cy="264" rx="116" ry="9" fill="rgba(91,183,173,0.16)" />

      <motion.g style={{ x: dashX, y: dashY }}>
        <motion.g
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: isHovered ? -4 : 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
        <rect x="218" y="42" width="84" height="56" rx="5" fill="#FFFFFF" stroke="#E2DCD0" strokeWidth="1.2" />
        <rect x="218" y="42" width="84" height="8" rx="3" fill="#17A294" />
        <circle cx="242" cy="70" r="14" fill="#E6C258" />
        <path d="M 242 70 V 56 A 14 14 0 0 1 256 70 Z" fill="#D95338" />
        <path d="M 242 70 H 256 A 14 14 0 0 1 242 84 Z" fill="#17A294" />
        <rect x="266" y="59" width="24" height="4" rx="2" fill="#5BB7AD" />
        {[12, 18, 14, 21].map((h, i) => (
          <motion.rect
            key={i}
            x={266 + i * 6}
            y={88 - h}
            width="4"
            height={h}
            rx="1"
            fill={i % 2 === 0 ? '#17A294' : '#0A3D37'}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.36, delay: 0.14 + i * 0.06 }}
            style={{ originY: '88px' }}
          />
        ))}
        <rect x="256" y="92" width="30" height="16" rx="4" fill="#5B86D6" />
        </motion.g>
      </motion.g>

      <g>
        <line x1="168" y1="220" x2="154" y2="262" stroke="#178B7F" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="210" y1="220" x2="222" y2="262" stroke="#178B7F" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="190" y1="220" x2="190" y2="258" stroke="#178B7F" strokeWidth="3" strokeLinecap="round" />
        <polygon points="154,132 222,132 232,222 146,222" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1.4" />
        {[28, 22, 15, 32, 26].map((h, i) => (
          <motion.rect
            key={i}
            x={162 + i * 11}
            y={180 - h}
            width="7"
            height={h}
            rx="1.5"
            fill={i === 3 ? '#D95338' : '#246B96'}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.42, delay: 0.12 + i * 0.06, ease: EASE }}
            style={{ originY: '180px' }}
          />
        ))}
        <motion.path
          d="M 158 208 L 175 198 L 192 206 L 214 192"
          fill="none"
          stroke="#1B766B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
        />
        <circle cx="175" cy="198" r="2.8" fill="#D95338" />
        <circle cx="192" cy="206" r="2.8" fill="#1B766B" />
        <circle cx="214" cy="192" r="2.8" fill="#E6C258" />
      </g>

      <g>
        <path
          d="M 134 78 C 148 70, 166 56, 178 44"
          fill="none"
          stroke="#263B59"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="182" cy="40" r="6" fill="#F2B89B" />
        <path
          d="M 110 74 C 94 74, 80 86, 82 104 C 84 114, 96 122, 108 124"
          fill="none"
          stroke="#263B59"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M 102 74 L 136 74 L 140 156 L 98 156 Z" fill="#263B59" />
        <polygon points="113,74 128,74 124,142 112,142" fill="#FFFFFF" />
        <motion.path
          d="M 119 78 C 102 92, 82 96, 62 90"
          fill="none"
          stroke="#17A294"
          strokeWidth="6"
          strokeLinecap="round"
          animate={{ d: isHovered ? 'M 119 78 C 100 94, 80 100, 60 94' : 'M 119 78 C 102 92, 82 96, 62 90' }}
          transition={{ duration: 0.35 }}
        />
        <circle cx="118" cy="56" r="10.5" fill="#F2B89B" />
        <path d="M 109 53 C 110 43, 128 43, 127 56 C 122 49, 114 50, 109 53 Z" fill="#6D4438" />
        <path d="M 98 156 L 118 156 L 112 256 L 96 256 Z" fill="#172A45" />
        <path d="M 120 156 L 139 156 L 142 256 L 126 256 Z" fill="#172A45" />
        <ellipse cx="102" cy="259" rx="10" ry="4.5" fill="#5A302C" />
        <ellipse cx="136" cy="259" rx="10" ry="4.5" fill="#5A302C" />
      </g>

      <g>
        <path d="M 454 202 C 446 184, 458 164, 474 166 C 470 182, 464 196, 458 208 Z" fill="#1B766B" />
        <path d="M 458 208 C 468 190, 484 182, 494 190 C 482 202, 470 212, 460 220 Z" fill="#2F7F76" />
        <rect x="444" y="218" width="28" height="36" rx="4" fill="#E6C258" />

        <rect x="330" y="138" width="32" height="62" rx="5" fill="#17A294" />
        <rect x="400" y="138" width="32" height="62" rx="5" fill="#17A294" />
        <line x1="336" y1="200" x2="336" y2="254" stroke="#178B7F" strokeWidth="3" />
        <line x1="322" y1="254" x2="350" y2="254" stroke="#178B7F" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="416" y1="200" x2="416" y2="254" stroke="#178B7F" strokeWidth="3" />
        <line x1="402" y1="254" x2="430" y2="254" stroke="#178B7F" strokeWidth="2.6" strokeLinecap="round" />

        <path d="M 326 106 C 308 106, 304 126, 309 144 C 312 152, 316 154, 322 154 H 338 C 344 150, 346 138, 342 122 C 339 112, 333 106, 326 106 Z" fill="#5D372B" />
        <circle cx="324" cy="122" r="8.5" fill="#F2B89B" />
        <path d="M 315 119 C 318 112, 330 112, 333 120 C 328 116, 320 116, 315 119 Z" fill="#5D372B" />
        <path d="M 304 136 C 304 132, 338 132, 342 146 L 344 176 H 302 Z" fill="#EA5A36" />
        <path d="M 304 150 L 290 168 L 306 174" fill="none" stroke="#EA5A36" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 284 186 L 328 186 L 324 202 L 304 204 L 302 252 L 286 252 L 284 202 Z" fill="#C9A27E" />
        <ellipse cx="290" cy="256" rx="9" ry="4" fill="#172A45" />

        <circle cx="398" cy="118" r="9" fill="#F2B89B" />
        <path d="M 390 115 C 390 105, 410 105, 408 118 C 403 113, 396 113, 390 115 Z" fill="#6D4438" />
        <path d="M 378 134 C 378 130, 416 130, 418 146 L 420 176 H 376 Z" fill="#E6C258" />
        <path d="M 380 148 L 366 168 L 382 174" fill="none" stroke="#E6C258" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 358 186 L 404 186 L 400 204 L 378 206 L 376 252 L 360 252 L 358 202 Z" fill="#263B59" />
        <ellipse cx="364" cy="256" rx="9" ry="4" fill="#172A45" />

        <rect x="242" y="176" width="210" height="8" rx="3" fill="#17A294" />
        <line x1="256" y1="184" x2="256" y2="262" stroke="#178B7F" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="436" y1="184" x2="436" y2="262" stroke="#178B7F" strokeWidth="3.5" strokeLinecap="round" />

        <polygon points="262,152 296,152 304,176 268,176" fill="#263B59" />
        <polygon points="344,152 378,152 386,176 350,176" fill="#263B59" />
        <rect x="412" y="156" width="32" height="6" rx="1" fill="#FFFFFF" stroke="#0A3D37" strokeWidth="1" />
        <rect x="408" y="163" width="36" height="6" rx="1" fill="#E6C258" stroke="#0A3D37" strokeWidth="1" />
        <rect x="412" y="170" width="32" height="6" rx="1" fill="#5BB7AD" stroke="#0A3D37" strokeWidth="1" />
      </g>
    </svg>
  )
}

function ContentBrandingScene({ isHovered, shiftX, shiftY }: SceneProps) {
  const floatX = useTransform(shiftX, (v) => v * 0.75)
  const floatY = useTransform(shiftY, (v) => v * 0.75)

  return (
    <svg viewBox="0 0 520 310" preserveAspectRatio="xMidYMid meet" className="w-full h-full block" aria-hidden="true">
      <motion.circle
        cx="260"
        cy="176"
        r="74"
        fill="#E6C258"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: isHovered ? 1.04 : 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        style={{ originX: '260px', originY: '176px' }}
      />
      <motion.circle
        cx="260"
        cy="176"
        r="92"
        fill="none"
        stroke="#E6C258"
        strokeWidth="1.6"
        strokeDasharray="6 6"
        opacity="0.55"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '260px', originY: '176px' }}
      />

      <motion.g
        fill="#E6C258"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="136" cy="48" r="5" />
        <circle cx="246" cy="48" r="5.5" />
        <circle cx="364" cy="52" r="4.5" />
        <circle cx="110" cy="218" r="4.5" />
        <circle cx="390" cy="142" r="5" />
      </motion.g>

      <g stroke="#082E29" strokeWidth="1.8" strokeLinejoin="round">
        <motion.g
          animate={{ x: [-3, 3, -3] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M 62 78 C 62 66, 74 58, 86 62 C 92 48, 114 49, 120 63 C 132 65, 134 79, 124 83 L 68 83 Z" fill="#082E29" />
          <path d="M 70 76 C 70 67, 81 60, 91 63 C 96 52, 115 53, 120 64 C 130 66, 132 77, 123 81 L 75 81 Z" fill="#FFFFFF" />
          <path d="M 100 74 V 62 M 94 68 L 100 62 L 106 68" fill="none" strokeWidth="2.2" strokeLinecap="round" />
        </motion.g>

        <circle cx="78" cy="114" r="10.5" fill="#E6C258" stroke="none" />
        <line x1="84" y1="120" x2="100" y2="136" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="80" cy="115" r="5" fill="#FFFFFF" />

        <rect x="46" y="160" width="36" height="58" rx="5" fill="#FFFFFF" />
        <rect x="51" y="169" width="26" height="36" fill="#FAF3DD" />
        <path d="M 56 187 H 71 M 65 181 L 72 187 L 65 193" fill="none" stroke="#E6C258" strokeWidth="2.5" strokeLinecap="round" />

        <polygon points="104,136 172,136 172,182 104,182" fill="#FFFFFF" />
        <polyline points="104,138 138,162 172,138" fill="none" />
        <rect x="116" y="114" width="44" height="30" fill="#FFFFFF" />
        <path d="M 126 131 H 148 M 141 124 L 148 131 L 141 138" fill="none" stroke="#E6C258" strokeWidth="2.8" strokeLinecap="round" />

        <rect x="112" y="200" width="40" height="58" rx="5" fill="#E6C258" />
        <rect x="116" y="208" width="32" height="40" rx="2" fill="#FFFFFF" />
        <circle cx="132" cy="227" r="8" fill="#E6C258" />
        <line x1="138" y1="232" x2="144" y2="238" strokeWidth="2.4" strokeLinecap="round" />

        <rect x="46" y="228" width="36" height="14" rx="4" fill="#FFFFFF" />
        <line x1="53" y1="235" x2="74" y2="235" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="48" cy="252" r="4.5" fill="#5BB7AD" />
        <circle cx="66" cy="250" r="5" fill="#E6C258" />
        <circle cx="84" cy="252" r="4.5" fill="#5BB7AD" />
        <path d="M 38 272 C 38 261, 58 261, 58 272 Z" fill="#FFFFFF" />
        <path d="M 56 272 C 56 259, 76 259, 76 272 Z" fill="#E6C258" />
        <path d="M 74 272 C 74 261, 94 261, 94 272 Z" fill="#FFFFFF" />
      </g>

      <motion.g
        style={{ x: floatX, y: floatY }}
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: isHovered ? 1.07 : 1, y: [0, -3, 0] }}
        transition={{
          opacity: { duration: 0.35, delay: 0.08, ease: EASE },
          scale: { duration: 0.28 },
          y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <ellipse cx="192" cy="54" rx="42" ry="27" fill="#FFFFFF" stroke="#082E29" strokeWidth="1.8" />
        <polygon points="168,75 156,92 182,80" fill="#FFFFFF" stroke="#082E29" strokeWidth="1.8" strokeLinejoin="round" />
        <ellipse cx="192" cy="54" rx="40" ry="25" fill="#FFFFFF" />
        <circle cx="192" cy="54" r="18" fill="#E6C258" stroke="#082E29" strokeWidth="1.8" />
        <polygon points="187,46 203,54 187,62" fill="#FFFFFF" stroke="#082E29" strokeWidth="1.6" strokeLinejoin="round" />
      </motion.g>

      <motion.g style={{ x: floatX, y: floatY }}>
        <motion.g
          stroke="#082E29"
          strokeWidth="1.8"
          strokeLinejoin="round"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
        >
          <motion.path
            animate={{ x: [3, -3, 3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            d="M 278 48 C 278 38, 289 32, 299 35 C 304 23, 323 24, 328 36 C 338 38, 340 49, 330 53 L 285 53 Z"
            fill="#FFFFFF"
          />

          <rect x="296" y="64" width="120" height="38" rx="6" fill="#FFFFFF" />
          <polygon points="304,102 298,116 320,102" fill="#FFFFFF" />
          <line x1="312" y1="78" x2="394" y2="78" strokeWidth="2.6" stroke="#0A3D37" strokeLinecap="round" />
          <line x1="312" y1="89" x2="372" y2="89" strokeWidth="2.2" stroke="#5BB7AD" strokeLinecap="round" />
          <motion.g
            animate={{ x: isHovered ? [0, 3, 0] : [0, 2, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="400,82 436,48 444,56 408,90" fill="#E6C258" />
            <polygon points="396,93 408,90 400,82" fill="#082E29" />
          </motion.g>

          <rect x="342" y="114" width="76" height="28" rx="5" fill="#FFFFFF" />
          <line x1="354" y1="124" x2="404" y2="124" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="354" y1="132" x2="392" y2="132" strokeWidth="1.8" strokeLinecap="round" />

          <rect x="352" y="152" width="58" height="58" rx="5" fill="#FFFFFF" />
          {[12, 18, 14, 24].map((h, i) => (
            <motion.rect
              key={i}
              x={362 + i * 11}
              y={202 - h}
              width="6"
              height={h}
              rx="1"
              fill="#0A3D37"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.35, delay: 0.18 + i * 0.05 }}
              style={{ originY: '202px' }}
            />
          ))}
          <motion.polyline
            points="362,186 376,174 386,179 402,164"
            fill="none"
            stroke="#E6C258"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
          />

          <motion.g
            animate={{ rotate: isHovered ? -6 : [-2, 2, -2] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '434px', originY: '202px' }}
          >
            <polygon points="422,190 470,168 476,206 422,200" fill="#FFFFFF" />
            <polygon points="422,190 442,180 448,203 422,200" fill="#E6C258" />
            <rect x="432" y="200" width="8" height="16" fill="#5BB7AD" />
          </motion.g>

          <circle cx="382" cy="240" r="5.5" fill="#5BB7AD" />
          <circle cx="408" cy="237" r="6" fill="#E6C258" />
          <circle cx="434" cy="240" r="5.5" fill="#5BB7AD" />
          <path d="M 370 264 C 370 251, 394 251, 394 264 Z" fill="#FFFFFF" />
          <path d="M 394 264 C 394 248, 422 248, 422 264 Z" fill="#E6C258" />
          <path d="M 422 264 C 422 251, 446 251, 446 264 Z" fill="#FFFFFF" />
        </motion.g>
      </motion.g>

      <g stroke="#082E29" strokeWidth="1.9" strokeLinejoin="round">
        <path
          d="M 260 112 C 236 112, 224 128, 223 152 C 222 170, 214 184, 206 190 C 216 194, 228 190, 232 182 H 288 C 292 190, 304 194, 314 190 C 306 184, 298 170, 297 152 C 296 128, 284 112, 260 112 Z"
          fill="#082E29"
        />
        <ellipse cx="239" cy="153" rx="4.5" ry="6.5" fill="#E6C258" />
        <ellipse cx="281" cy="153" rx="4.5" ry="6.5" fill="#E6C258" />
        <path d="M 252 176 V 192 H 268 V 176 Z" fill="#FFFFFF" stroke="none" />
        <path
          d="M 240 144 C 240 128, 250 124, 260 127 C 270 124, 280 128, 280 144 V 158 C 280 172, 270 181, 260 181 C 250 181, 240 172, 240 158 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 239 144 C 240 128, 251 124, 260 128 C 255 137, 246 142, 239 144 Z"
          fill="#082E29"
        />
        <path
          d="M 281 144 C 280 128, 269 124, 260 128 C 265 137, 274 142, 281 144 Z"
          fill="#082E29"
        />
        <path d="M 246 145 Q 251 142 256 145" fill="none" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 264 145 Q 269 142 274 145" fill="none" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="251" cy="152" r="2" fill="#082E29" stroke="none" />
        <circle cx="269" cy="152" r="2" fill="#082E29" stroke="none" />
        <path d="M 254 166 Q 260 171 266 166" fill="none" strokeWidth="1.8" strokeLinecap="round" />

        <path d="M 222 192 C 234 186, 286 186, 298 192 L 314 236 H 206 Z" fill="#E6C258" />
        <path d="M 222 192 L 204 236 L 216 266 H 228 L 222 232 Z" fill="#FFFFFF" />
        <path d="M 298 192 L 316 236 L 304 266 H 292 L 298 232 Z" fill="#FFFFFF" />
        <rect x="212" y="212" width="96" height="58" rx="5" fill="#FFFFFF" />
        <circle cx="260" cy="241" r="8" fill="#E6C258" />
      </g>

      <line x1="34" y1="272" x2="486" y2="272" stroke="#5BB7AD" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}

function TopicIllustration({
  index,
  isHovered,
  pointerX,
  pointerY,
}: {
  index: number
  isHovered: boolean
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
}) {
  const shiftX = useSpring(pointerX, { stiffness: 180, damping: 24 })
  const shiftY = useSpring(pointerY, { stiffness: 180, damping: 24 })

  if (index === 0) return <LocationScene isHovered={isHovered} shiftX={shiftX} shiftY={shiftY} />
  if (index === 1) return <ApprovalsScene isHovered={isHovered} shiftX={shiftX} shiftY={shiftY} />
  if (index === 2) return <SalesPitchScene isHovered={isHovered} shiftX={shiftX} shiftY={shiftY} />
  return <ContentBrandingScene isHovered={isHovered} shiftX={shiftX} shiftY={shiftY} />
}

export default function LearnHeroDesktop() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [isCardHovered, setIsCardHovered] = useState(false)
  const [isSceneHovered, setIsSceneHovered] = useState(false)
  const [replayKey, setReplayKey] = useState(0)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  useEffect(() => {
    if (isCardHovered || hoveredIdx !== null) return
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % topics.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [isCardHovered, hoveredIdx])

  const currentIdx = hoveredIdx ?? activeIdx
  const activeTopic = topics[currentIdx] ?? topics[0]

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

  function handleSelectTopic(idx: number) {
    setActiveIdx(idx)
    setReplayKey((prev) => prev + 1)
  }

  return (
    <section className="p-0">
      <div
        className="zh thz w-full box-border [background:linear-gradient(135deg,#062622_0%,#0A3D37_52%,#11524A_100%)] relative overflow-hidden text-[#FFFFFF] rounded-none"
      >
        <div className="thb frh max-w-[1296px] my-0 mx-auto box-border relative z-[2] grid items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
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

          <div
            onMouseEnter={() => setIsCardHovered(true)}
            onMouseLeave={() => setIsCardHovered(false)}
            className="pvi min-w-0 text-[#FFFFFF]"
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
              aria-label={activeTopic.title}
              className="h-[248px] @[560px]/pg:h-[284px] cursor-pointer focus-visible:outline-none"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentIdx}-${replayKey}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="w-full h-full"
                >
                  <TopicIllustration
                    index={currentIdx}
                    isHovered={isSceneHovered}
                    pointerX={pointerX}
                    pointerY={pointerY}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <ul className="m-0 pt-[10px] grid grid-cols-1 @[560px]/pg:grid-cols-2 gap-[8px] min-w-0">
              {topics.map((topic, idx) => {
                const TopicIcon = topicIcons[idx] ?? MapPin
                const isActive = currentIdx === idx
                return (
                  <li key={topic.title} className="list-none min-w-0">
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => handleSelectTopic(idx)}
                      className={`w-full h-full box-border border-0 text-left cursor-pointer flex gap-[11px] items-center rounded-[4px] py-[11px] px-[12px] [transition:background-color_0.2s_ease,color_0.2s_ease] ${
                        isActive
                          ? 'bg-[rgba(255,255,255,0.16)] text-[#FFFFFF]'
                          : 'bg-[rgba(255,255,255,0.07)] text-[#FFFFFF] hover:bg-[rgba(255,255,255,0.12)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex-none w-[36px] h-[36px] rounded-[4px] inline-flex items-center justify-center ${
                          isActive ? 'bg-[#E6C258] text-[#0A3D37]' : 'bg-[rgba(255,255,255,0.1)] text-[#E6C258]'
                        }`}
                      >
                        <TopicIcon size={19} weight="duotone" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <strong className="block text-[15.5px] leading-[1.24] font-semibold tracking-[-0.014em] text-[#FFFFFF]">
                          {topic.title}
                        </strong>
                        <span
                          className={`block mt-[2px] text-[13px] leading-[1.32] ${
                            isActive ? 'text-[#EBF3F0]' : 'text-[#C6DCD8]'
                          }`}
                        >
                          {topic.subtitle}
                        </span>
                      </span>
                      <span
                        className={`text-[11.5px] font-bold flex-none tabular-nums ${
                          isActive ? 'text-[#E6C258]' : 'text-[#96D3CC]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
