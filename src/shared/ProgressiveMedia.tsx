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
      className={`${[
        'fare-media-frame',
        zoomOnHover ? 'fare-media-zoom' : '',
        wrapperClassName ?? '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')} relative overflow-hidden ${(style?.height === '100%') ? "h-full" : "h-auto"}`}
      style={{ width: style?.width ?? '100%', aspectRatio, borderRadius: radius, background: skeletonBg, ...wrapperStyle }}
    >
      {!loaded && (
        <span
          aria-hidden="true"
          className="fare-skeleton absolute inset-0 z-[1]"
          style={{ borderRadius: radius }}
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
        className={`block w-full [transition:opacity_0.44s_cubic-bezier(0.22,1,0.36,1),transform_0.56s_cubic-bezier(0.22,1,0.36,1),filter_0.44s_cubic-bezier(0.22,1,0.36,1)] ${(style?.height === '100%') ? "h-full" : "h-auto"} ${(loaded) ? "opacity-[1]" : "opacity-[0]"} ${(loaded) ? "[transform:scale(1)]" : "[transform:scale(1.018)]"} ${(loaded) ? "[filter:blur(0px)]" : "[filter:blur(4px)]"}`} style={{ ...style }}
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
          className="jrw grid items-center gap-[16px] [border-top:1px_solid_rgba(10,61,55,0.09)] py-[18px] px-[24px]"
        >
          <div className="grid gap-[8px]">
            <span className="fare-skeleton h-[20px] w-[68%] rounded-[4px]" />
            <span className="fare-skeleton h-[14px] w-[42%] rounded-[4px]" />
          </div>
          <span className="fare-skeleton h-[18px] w-[74%] rounded-[4px]" />
          <span className="fare-skeleton h-[18px] w-[62%] rounded-[4px]" />
          <span className="fare-skeleton h-[42px] w-[112px] rounded-[8px] justify-self-end" />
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
      className={`${gridClassName} mt-[14px] mx-0 mb-0 p-0 grid`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: EASE }}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, idx) => (
        <li
          key={idx}
          className={`${gridClassName.includes('fg') ? 'fc' : undefined} list-none bg-[#FFFFFF] rounded-[8px] overflow-hidden [border:1px_solid_rgba(10,61,55,0.08)]`}
        >
          <div className="fare-skeleton w-full" style={{ height: mediaHeight }} />
          <div className="pt-[20px] px-[22px] pb-[24px] grid gap-[12px]">
            <span className="fare-skeleton h-[14px] w-[42%] rounded-[4px]" />
            <span className="fare-skeleton h-[22px] w-[84%] rounded-[4px]" />
            <div className="flex gap-[8px]">
              <span className="fare-skeleton h-[28px] w-[92px] rounded-[8px]" />
              <span className="fare-skeleton h-[28px] w-[84px] rounded-[8px]" />
            </div>
            <span className="fare-skeleton h-[42px] w-full rounded-[8px] mt-[6px]" />
          </div>
        </li>
      ))}
    </motion.ul>
  )
}
