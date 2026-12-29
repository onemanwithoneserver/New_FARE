import { ShieldCheck } from '@phosphor-icons/react'
import { useRive } from '@rive-app/react-canvas'
import { LottieLight } from 'lottie-react'
import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

const orbitalCompassLottie = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 120,
  w: 120,
  h: 120,
  nm: 'FARE Compass Orbit',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Orbit',
      sr: 1,
      ks: {
        o: { a: 0, k: 90 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 120, s: [360] },
          ],
        },
        p: { a: 0, k: [60, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [88, 88] },
          nm: 'OrbitRing',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.243, 0.694, 0.643, 0.7] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2.5 },
          d: [
            { n: 'd', nm: 'dash', v: { a: 0, k: 10 } },
            { n: 'g', nm: 'gap', v: { a: 0, k: 8 } },
          ],
          nm: 'DashedStroke',
        },
        {
          ty: 'el',
          p: { a: 0, k: [44, 0] },
          s: { a: 0, k: [12, 12] },
          nm: 'GoldDot',
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.902, 0.761, 0.345, 1] },
          o: { a: 0, k: 100 },
          nm: 'DotFill',
        },
      ],
      ip: 0,
      op: 120,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Core',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 45 },
        p: { a: 0, k: [60, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [92, 92, 100], e: [106, 106, 100] },
            { t: 60, s: [106, 106, 100], e: [92, 92, 100] },
            { t: 120, s: [92, 92, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: 'rc',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [28, 28] },
          r: { a: 0, k: 6 },
          nm: 'Diamond',
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.902, 0.761, 0.345, 0.28] },
          o: { a: 0, k: 100 },
          nm: 'Fill',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.902, 0.761, 0.345, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 3 },
          nm: 'Stroke',
        },
      ],
      ip: 0,
      op: 120,
      st: 0,
    },
  ],
}

export function LottieVerifiedPulse({ size = 48, style }: { size?: number; style?: CSSProperties }) {
  const iconSize = Math.round(size * 0.56)
  return (
    <span
      aria-hidden="true"
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'rgba(230, 194, 88, 0.16)',
        color: '#E6C258',
        flex: 'none',
        ...style,
      }}
    >
      <motion.span
        animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0, 0.55] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '1.5px solid rgba(230, 194, 88, 0.55)',
          pointerEvents: 'none',
        }}
      />
      <ShieldCheck size={iconSize} weight="duotone" style={{ position: 'relative', zIndex: 1 }} />
    </span>
  )
}

export function LottieOrbitCompass({ size = 54, style }: { size?: number; style?: CSSProperties }) {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <span aria-hidden="true" style={{ display: 'inline-block', width: size, height: size, flex: 'none', ...style }}>
      <LottieLight src={orbitalCompassLottie} loop={!reduced} autoplay={!reduced} style={{ width: '100%', height: '100%' }} />
    </span>
  )
}

export function RiveInteractiveAccent({
  src,
  size = 44,
  style,
}: {
  src?: string
  size?: number
  style?: CSSProperties
}) {
  const { RiveComponent } = useRive(
    src
      ? {
          src,
          autoplay: true,
        }
      : {},
  )

  return (
    <span
      aria-hidden="true"
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: 8,
        overflow: 'hidden',
        flex: 'none',
        ...style,
      }}
    >
      {src ? (
        <RiveComponent style={{ width: '100%', height: '100%' }} />
      ) : (
        <LottieOrbitCompass size={size} />
      )}
    </span>
  )
}
