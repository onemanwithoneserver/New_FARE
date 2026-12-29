import { motion } from 'motion/react'
import { useCallback, useState, type CSSProperties, type ImgHTMLAttributes } from 'react'
import { EASE } from './theme'

interface ProgressiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string
  wrapperStyle?: CSSProperties
  skeletonBg?: string
  zoomOnHover?: boolean
}

export function ProgressiveImage({
  src,
  alt = '',
  className,
  style,
  wrapperClassName,
  wrapperStyle,
  skeletonBg = '#EAE4D5',
  zoomOnHover = true,
  onLoad,
  onError,
  ...rest
}: ProgressiveImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const loaded = loadedSrc === (src ?? '')

  const imgRef = useCallback(
    (node: HTMLImageElement | null) => {
      if (node && node.complete && node.naturalWidth > 0 && src) {
        setLoadedSrc(src)
      }
    },
    [src],
  )

  const aspectRatio = style?.aspectRatio
  const radius = style?.borderRadius

  return (
    <span
      className={[
        'fare-media-frame',
        zoomOnHover ? 'fare-media-zoom' : '',
        wrapperClassName ?? '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        position: 'relative',
        width: style?.width ?? '100%',
        height: style?.height === '100%' ? '100%' : 'auto',
        aspectRatio,
        borderRadius: radius,
        overflow: 'hidden',
        background: skeletonBg,
        ...wrapperStyle,
      }}
    >
      {!loaded && (
        <span
          aria-hidden="true"
          className="fare-skeleton"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            borderRadius: radius,
          }}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={rest.loading ?? 'eager'}
        decoding={rest.decoding ?? 'async'}
        onLoad={(e) => {
          if (src) setLoadedSrc(src)
          onLoad?.(e)
        }}
        onError={(e) => {
          if (src) setLoadedSrc(src)
          onError?.(e)
        }}
        style={{
          ...style,
          display: 'block',
          width: '100%',
          height: style?.height === '100%' ? '100%' : 'auto',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'scale(1)' : 'scale(1.018)',
          filter: loaded ? 'blur(0px)' : 'blur(4px)',
          transition:
            'opacity 0.44s cubic-bezier(0.22, 1, 0.36, 1), transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), filter 0.44s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        {...rest}
      />
    </span>
  )
}

export function JobSkeletonList({ count = 4 }: { count?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: EASE }}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="jrw"
          style={{
            display: 'grid',
            alignItems: 'center',
            gap: 16,
            borderTop: '1px solid rgba(10,61,55,0.09)',
            padding: '18px 24px',
          }}
        >
          <div style={{ display: 'grid', gap: 8 }}>
            <span className="fare-skeleton" style={{ height: 20, width: '68%', borderRadius: 4 }} />
            <span className="fare-skeleton" style={{ height: 14, width: '42%', borderRadius: 4 }} />
          </div>
          <span className="fare-skeleton" style={{ height: 18, width: '74%', borderRadius: 4 }} />
          <span className="fare-skeleton" style={{ height: 18, width: '62%', borderRadius: 4 }} />
          <span className="fare-skeleton" style={{ height: 42, width: 112, borderRadius: 8, justifySelf: 'end' }} />
        </div>
      ))}
    </motion.div>
  )
}

export function CardSkeletonGrid({
  count = 3,
  gridClassName,
  mediaHeight = 176,
}: {
  count?: number
  gridClassName: string
  mediaHeight?: number
}) {
  return (
    <motion.ul
      className={gridClassName}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: EASE }}
      aria-hidden="true"
      style={{ margin: '14px 0 0', padding: 0, display: 'grid' }}
    >
      {Array.from({ length: count }, (_, idx) => (
        <li
          key={idx}
          className={gridClassName.includes('fg') ? 'fc' : undefined}
          style={{
            listStyle: 'none',
            background: '#FFFFFF',
            borderRadius: 8,
            overflow: 'hidden',
            border: '1px solid rgba(10,61,55,0.08)',
          }}
        >
          <div className="fare-skeleton" style={{ height: mediaHeight, width: '100%' }} />
          <div style={{ padding: '20px 22px 24px', display: 'grid', gap: 12 }}>
            <span className="fare-skeleton" style={{ height: 14, width: '42%', borderRadius: 4 }} />
            <span className="fare-skeleton" style={{ height: 22, width: '84%', borderRadius: 4 }} />
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="fare-skeleton" style={{ height: 28, width: 92, borderRadius: 8 }} />
              <span className="fare-skeleton" style={{ height: 28, width: 84, borderRadius: 8 }} />
            </div>
            <span className="fare-skeleton" style={{ height: 42, width: '100%', borderRadius: 8, marginTop: 6 }} />
          </div>
        </li>
      ))}
    </motion.ul>
  )
}
