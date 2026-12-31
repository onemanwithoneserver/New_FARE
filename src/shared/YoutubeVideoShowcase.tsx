import { Pause, Play } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { EASE } from './theme'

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
    <motion.button
      type="button"
      onClick={() => setIsPlaying((p) => !p)}
      aria-label={`${isPlaying ? 'Pause' : 'Play'} ${title}`}
      aria-pressed={isPlaying}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: EASE }}
      className={`group relative block w-full max-w-[560px] mx-auto aspect-[16/9] border-0 rounded-[8px] overflow-hidden [background:linear-gradient(145deg,#FFFFFF_0%,#F6F3EB_56%,#EBF3F0_100%)] shadow-[0_20px_44px_-24px_rgba(6,38,34,0.24)] hover:shadow-[0_26px_52px_-22px_rgba(6,38,34,0.3)] [transition:box-shadow_0.25s_ease] cursor-pointer select-none p-0 focus-visible:outline-2 focus-visible:outline-[#966E1B] ${className}`}
    >
      <motion.span
        aria-hidden="true"
        animate={isPlaying ? { opacity: [0.75, 1, 0.75], scale: [1, 1.04, 1] } : { opacity: 0.65, scale: 1 }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 [background:radial-gradient(circle_at_72%_28%,rgba(230,194,88,0.2)_0%,transparent_58%),radial-gradient(circle_at_26%_78%,rgba(27,118,107,0.12)_0%,transparent_56%)] pointer-events-none"
      />
      <span className="relative z-[2] w-full h-full flex items-center justify-center">
        {isPlaying && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.48], opacity: [0.55, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-[58px] h-[58px] rounded-full bg-[#FFFFFF] pointer-events-none"
          />
        )}
        <motion.span
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative w-[58px] h-[58px] rounded-full bg-[#FFFFFF] text-[#0F0F0F] shadow-[0_12px_28px_-8px_rgba(6,38,34,0.2)] inline-flex items-center justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isPlaying ? (
              <motion.span
                key="pause"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.72 }}
                transition={{ duration: 0.16, ease: EASE }}
                className="inline-flex items-center justify-center"
              >
                <Pause size={24} weight="fill" className="text-[#0F0F0F]" />
              </motion.span>
            ) : (
              <motion.span
                key="play"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.72 }}
                transition={{ duration: 0.16, ease: EASE }}
                className="inline-flex items-center justify-center"
              >
                <Play size={24} weight="fill" className="text-[#0F0F0F] ml-[2px]" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      </span>
    </motion.button>
  )
}

export interface YoutubeShortVideoProps {
  title: string
  handle?: string
  durationSeconds?: number
  likesLabel?: string
  commentsLabel?: string
  subtitle?: string
  initialPlaying?: boolean
  className?: string
}

export function YoutubeShortPlayer({
  title,
  initialPlaying = true,
  className = '',
}: YoutubeShortVideoProps) {
  const [isPlaying, setIsPlaying] = useState(initialPlaying)

  return (
    <motion.button
      type="button"
      onClick={() => setIsPlaying((p) => !p)}
      aria-label={`${isPlaying ? 'Pause' : 'Play'} Short: ${title}`}
      aria-pressed={isPlaying}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: EASE }}
      className={`group relative block w-full max-w-[210px] mx-auto aspect-[9/16] border-0 rounded-[8px] overflow-hidden [background:linear-gradient(160deg,#FFFFFF_0%,#F6F3EB_56%,#EBF3F0_100%)] shadow-[0_16px_36px_-20px_rgba(6,38,34,0.2)] hover:shadow-[0_22px_44px_-18px_rgba(6,38,34,0.28)] [transition:box-shadow_0.25s_ease] cursor-pointer select-none p-0 focus-visible:outline-2 focus-visible:outline-[#966E1B] ${className}`}
    >
      <motion.span
        aria-hidden="true"
        animate={isPlaying ? { opacity: [0.75, 1, 0.75], scale: [1, 1.04, 1] } : { opacity: 0.65, scale: 1 }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 [background:radial-gradient(circle_at_68%_24%,rgba(230,194,88,0.2)_0%,transparent_58%),radial-gradient(circle_at_26%_78%,rgba(27,118,107,0.12)_0%,transparent_56%)] pointer-events-none"
      />
      <span className="relative z-[2] w-full h-full flex items-center justify-center">
        {isPlaying && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.46], opacity: [0.55, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-[48px] h-[48px] rounded-full bg-[#FFFFFF] pointer-events-none"
          />
        )}
        <motion.span
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative w-[48px] h-[48px] rounded-full bg-[#FFFFFF] text-[#0F0F0F] shadow-[0_10px_24px_-6px_rgba(6,38,34,0.2)] inline-flex items-center justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isPlaying ? (
              <motion.span
                key="pause"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.72 }}
                transition={{ duration: 0.16, ease: EASE }}
                className="inline-flex items-center justify-center"
              >
                <Pause size={20} weight="fill" className="text-[#0F0F0F]" />
              </motion.span>
            ) : (
              <motion.span
                key="play"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.72 }}
                transition={{ duration: 0.16, ease: EASE }}
                className="inline-flex items-center justify-center"
              >
                <Play size={20} weight="fill" className="text-[#0F0F0F] ml-[2px]" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      </span>
    </motion.button>
  )
}
