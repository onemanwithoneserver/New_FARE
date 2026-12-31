import { Pause, Play } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useState } from 'react'

export interface YoutubeLongVideoProps {
  title: string
  channel?: string
  durationSeconds?: number
  chapter?: string
  subtitle?: string
  highlights?: string[]
  initialPlaying?: boolean
  className?: string
}

export function YoutubeLongPlayer({
  title,
  initialPlaying = true,
  className = '',
}: YoutubeLongVideoProps) {
  const [isPlaying, setIsPlaying] = useState(initialPlaying)

  return (
    <button
      type="button"
      onClick={() => setIsPlaying((p) => !p)}
      aria-label={`${isPlaying ? 'Pause' : 'Play'} ${title}`}
      aria-pressed={isPlaying}
      className={`group relative block w-full aspect-[16/9] rounded-[8px] overflow-hidden [border:1px_solid_rgba(10,61,55,0.12)] [background:linear-gradient(145deg,#FFFFFF_0%,#F6F3EB_56%,#EBF3F0_100%)] shadow-[0_20px_44px_-24px_rgba(6,38,34,0.26)] cursor-pointer select-none p-0 focus-visible:outline-2 focus-visible:outline-[#966E1B] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 [background:radial-gradient(circle_at_72%_28%,rgba(230,194,88,0.18)_0%,transparent_58%),radial-gradient(circle_at_26%_78%,rgba(27,118,107,0.1)_0%,transparent_56%)] pointer-events-none"
      />
      <span className="relative z-[2] w-full h-full flex items-center justify-center">
        <motion.span
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="w-[58px] h-[58px] rounded-full bg-[#FFFFFF] text-[#0F0F0F] [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_12px_28px_-8px_rgba(6,38,34,0.22)] inline-flex items-center justify-center"
        >
          {isPlaying ? (
            <Pause size={24} weight="fill" className="text-[#0F0F0F]" />
          ) : (
            <Play size={24} weight="fill" className="text-[#0F0F0F] ml-[2px]" />
          )}
        </motion.span>
      </span>
    </button>
  )
}

export interface YoutubeShortVideoProps {
  title: string
  handle?: string
  durationSeconds?: number
  likesLabel?: string
  commentsLabel?: string
  subtitle?: string
  aspectClassName?: string
  initialPlaying?: boolean
  className?: string
}

export function YoutubeShortPlayer({
  title,
  aspectClassName = 'aspect-[9/14]',
  initialPlaying = true,
  className = '',
}: YoutubeShortVideoProps) {
  const [isPlaying, setIsPlaying] = useState(initialPlaying)

  return (
    <button
      type="button"
      onClick={() => setIsPlaying((p) => !p)}
      aria-label={`${isPlaying ? 'Pause' : 'Play'} Short: ${title}`}
      aria-pressed={isPlaying}
      className={`group relative block w-full ${aspectClassName} rounded-[8px] overflow-hidden [border:1px_solid_rgba(10,61,55,0.12)] [background:linear-gradient(160deg,#FFFFFF_0%,#F6F3EB_56%,#EBF3F0_100%)] shadow-[0_16px_36px_-20px_rgba(6,38,34,0.22)] cursor-pointer select-none p-0 focus-visible:outline-2 focus-visible:outline-[#966E1B] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 [background:radial-gradient(circle_at_68%_24%,rgba(230,194,88,0.18)_0%,transparent_58%),radial-gradient(circle_at_26%_78%,rgba(27,118,107,0.1)_0%,transparent_56%)] pointer-events-none"
      />
      <span className="relative z-[2] w-full h-full flex items-center justify-center">
        <motion.span
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="w-[48px] h-[48px] rounded-full bg-[#FFFFFF] text-[#0F0F0F] [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_10px_24px_-6px_rgba(6,38,34,0.22)] inline-flex items-center justify-center"
        >
          {isPlaying ? (
            <Pause size={20} weight="fill" className="text-[#0F0F0F]" />
          ) : (
            <Play size={20} weight="fill" className="text-[#0F0F0F] ml-[2px]" />
          )}
        </motion.span>
      </span>
    </button>
  )
}
