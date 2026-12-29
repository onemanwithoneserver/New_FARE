import { CaretDown, Info, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { EASE } from './theme'
import { useAnchoredPortal } from './useAnchoredPortal'
import { useDomTranslator, useLanguage } from './useI18n'

export function InfoTooltip({
  content,
  children,
  maxWidth = 270,
  className,
  style,
}: {
  content: ReactNode
  children: ReactNode
  maxWidth?: number
  className?: string
  style?: CSSProperties
}) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLSpanElement>(null)
  const posRef = useRef<HTMLDivElement>(null)
  const clipRef = useRef<HTMLDivElement>(null)
  const tipId = useId()
  const { language } = useLanguage()
  useDomTranslator(clipRef, language, open ? 'open' : 'closed')

  useAnchoredPortal({
    open,
    anchorRef: triggerRef,
    posRef,
    clipRef,
    minWidth: 160,
    maxWidth,
    align: 'left',
    gapY: 8,
    estHeight: 72,
    clipToScroller: true,
  })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const portal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <div
                ref={clipRef}
                className="fixed inset-0 z-[99990] pointer-events-none"
              >
                <div
                  ref={posRef}
                  className="fixed top-0 left-[12px] z-[99990] pointer-events-none"
                >
                  <motion.div
                    id={tipId}
                    role="tooltip"
                    initial={{ opacity: 0, y: -4, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    className="w-full box-border py-[9px] px-[12px] rounded-[8px] bg-[rgba(6,38,34,0.97)] [border:1px_solid_#E6C258] text-[#FBF9F4] [font-family:'Figtree','Noto_Sans_Telugu','Noto_Sans_Devanagari',system-ui,sans-serif] text-[13.5px] leading-[1.45] font-medium shadow-[0_12px_26px_-14px_rgba(4,24,22,0.5)]"
                  >
                    {content}
                  </motion.div>
                </div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null

  return (
    <span
      ref={triggerRef}
      tabIndex={0}
      aria-describedby={open ? tipId : undefined}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={() => setOpen((v) => !v)}
      className={className ?? 'inline-flex items-center'} style={{ ...style }}
    >
      {children}
      {portal}
    </span>
  )
}

export function HoverCard({
  trigger,
  title,
  children,
  maxWidth = 320,
  align = 'left',
  fullWidth = false,
}: {
  trigger: ReactNode
  title?: string
  children: ReactNode
  maxWidth?: number
  align?: 'left' | 'right'
  fullWidth?: boolean
}) {
  const [open, setOpen] = useState(false)
  const closeTimerRef = useRef<number | null>(null)
  const triggerRef = useRef<HTMLDivElement>(null)
  const posRef = useRef<HTMLDivElement>(null)
  const clipRef = useRef<HTMLDivElement>(null)
  const { language } = useLanguage()
  useDomTranslator(clipRef, language, open ? 'open' : 'closed')

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const scheduleClose = () => {
    cancelClose()
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 140)
  }

  useEffect(() => {
    if (!open) return
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node
      if (
        !triggerRef.current?.contains(target) &&
        !posRef.current?.contains(target)
      ) {
        setOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside, { passive: true })
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  useEffect(() => () => cancelClose(), [])

  useAnchoredPortal({
    open,
    anchorRef: triggerRef,
    posRef,
    clipRef,
    minWidth: 240,
    maxWidth,
    align,
    gapY: 10,
    estHeight: 132,
    clipToScroller: true,
  })

  const portal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <div
                ref={clipRef}
                className="fixed inset-0 z-[99992] pointer-events-none"
              >
                <div
                  ref={posRef}
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  className="fixed top-0 left-[12px] z-[99992] pointer-events-auto"
                >
                  <motion.div
                    initial={{ opacity: 0, y: -5, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -5, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    className="w-full box-border py-[14px] px-[16px] rounded-[8px] bg-[rgba(255,255,255,0.99)] [border:1px_solid_rgba(10,61,55,0.12)] [border-top:2.5px_solid_#C4962B] shadow-[0_18px_38px_-18px_rgba(6,38,34,0.28)] text-[#0A3D37] [font-family:'Figtree','Noto_Sans_Telugu','Noto_Sans_Devanagari',system-ui,sans-serif]"
                  >
                    {title && (
                      <p
                        className="mt-0 mx-0 mb-[6px] text-[13.5px] leading-[1.3] font-bold text-[#966E1B] tracking-[0.02em]"
                      >
                        {title}
                      </p>
                    )}
                    <div className="text-[14.5px] leading-[1.5] text-[#3F484A]">
                      {children}
                    </div>
                  </motion.div>
                </div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null

  return (
    <div
      ref={triggerRef}
      onMouseEnter={() => {
        cancelClose()
        setOpen(true)
      }}
      onMouseLeave={scheduleClose}
      onClick={() => setOpen((v) => !v)}
      className={`${(fullWidth) ? "block" : "inline-block"} ${(fullWidth) ? "w-full" : ""}`}
    >
      {trigger}
      {portal}
    </div>
  )
}

export function InfoPopover({
  label,
  title,
  children,
  tone = 'light',
  maxWidth = 340,
}: {
  label: string
  title?: string
  children: ReactNode
  tone?: 'light' | 'dark'
  maxWidth?: number
}) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const posRef = useRef<HTMLDivElement>(null)
  const clipRef = useRef<HTMLDivElement>(null)
  const popId = useId()
  const { language } = useLanguage()
  useDomTranslator(clipRef, language, open ? 'open' : 'closed')

  useEffect(() => {
    if (!open) return
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node
      if (
        !triggerRef.current?.contains(target) &&
        !posRef.current?.contains(target)
      ) {
        setOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside, { passive: true })
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  useAnchoredPortal({
    open,
    anchorRef: triggerRef,
    posRef,
    clipRef,
    minWidth: 250,
    maxWidth,
    align: 'left',
    gapY: 10,
    estHeight: 150,
    clipToScroller: true,
  })

  const isDark = tone === 'dark'

  const portal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <div
                ref={clipRef}
                className="fixed inset-0 z-[99994] pointer-events-none"
              >
                <div
                  ref={posRef}
                  className="fixed top-0 left-[12px] z-[99994] pointer-events-auto"
                >
                  <motion.div
                    id={popId}
                    role="dialog"
                    aria-label={title ?? label}
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    className="w-full box-border py-[15px] px-[16px] rounded-[8px] bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.14)] [border-top:2.5px_solid_#C4962B] shadow-[0_20px_42px_-18px_rgba(6,38,34,0.28)] text-[#0A3D37] [font-family:'Figtree','Noto_Sans_Telugu','Noto_Sans_Devanagari',system-ui,sans-serif]"
                  >
                    <div
                      className="flex items-center justify-between gap-[10px] mb-[8px]"
                    >
                      <span
                        className="text-[13.5px] font-bold text-[#966E1B] tracking-[0.01em]"
                      >
                        {title ?? label}
                      </span>
                      <button
                        type="button"
                        aria-label="Close details"
                        onClick={() => setOpen(false)}
                        className="w-[24px] h-[24px] rounded-full border-0 bg-[#F4F0E5] text-[#0A3D37] inline-flex items-center justify-center cursor-pointer p-0 flex-none"
                      >
                        <X size={12} weight="bold" />
                      </button>
                    </div>
                    <div className="text-[15px] leading-[1.5] text-[#1D1D1F]">
                      {children}
                    </div>
                  </motion.div>
                </div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null

  return (
    <span className="inline-flex items-center">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={popId}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-[7px] py-[6px] px-[12px] rounded-full [font-family:inherit] text-[14px] leading-[1.3] font-semibold cursor-pointer ${isDark ? (open ? 'text-[#E6C258] [border:1px_solid_#E6C258] bg-[rgba(230,194,88,0.2)]' : 'text-[#E6C258] [border:1px_solid_rgba(230,194,88,0.34)] bg-[rgba(255,255,255,0.08)]') : open ? 'text-[#0A3D37] [border:1px_solid_#966E1B] bg-[#FBF3DB]' : 'text-[#0A3D37] [border:1px_solid_rgba(10,61,55,0.16)] bg-[rgba(255,255,255,0.84)]'}`}
      >
        <Info
          aria-hidden="true"
          size={15}
          weight="duotone"
          className={`flex-none ${(isDark) ? "text-[#E6C258]" : "text-[#966E1B]"}`}
        />
        <span>{label}</span>
      </button>
      {portal}
    </span>
  )
}

export function CollapsiblePanel({
  closedLabel,
  openLabel,
  children,
  defaultOpen = false,
  compact = false,
}: {
  closedLabel: string
  openLabel?: string
  children: ReactNode
  defaultOpen?: boolean
  compact?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()

  return (
    <div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-[6px] rounded-full [border:1px_solid_rgba(10,61,55,0.14)] [font-family:inherit] leading-[1.3] font-semibold cursor-pointer ${(compact) ? "mt-[8px]" : "mt-[10px]"} ${(compact) ? "py-[4px] px-[10px]" : "py-[6px] px-[12px]"} ${(open) ? "bg-[#0A3D37]" : "bg-[rgba(255,255,255,0.78)]"} ${(open) ? "text-[#FBF9F4]" : "text-[#0A3D37]"} ${(compact) ? "text-[13px]" : "text-[13.5px]"}`}
      >
        <span>{open ? (openLabel ?? 'Show less') : closedLabel}</span>
        <CaretDown
          aria-hidden="true"
          size={13}
          weight="bold"
          className={`[transition:transform_0.22s_ease] ${(open) ? "text-[#E6C258]" : "text-[#966E1B]"} ${(open) ? "[transform:rotate(180deg)]" : "[transform:rotate(0deg)]"}`}
        />
      </button>
    </div>
  )
}

export function ContextDialog({
  open,
  onClose,
  eyebrow,
  title,
  footerNote,
  maxWidth = 480,
  children,
}: {
  open: boolean
  onClose: () => void
  eyebrow?: string
  title: string
  footerNote?: string
  maxWidth?: number
  children: ReactNode
}) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const { language } = useLanguage()
  useDomTranslator(dialogRef, language, open ? `open-${title}` : 'closed')

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[99998] bg-[rgba(6,38,34,0.54)] [backdrop-filter:blur(6px)] [-webkit-backdrop-filter:blur(6px)] flex items-center justify-center p-[20px] box-border [font-family:'Figtree','Noto_Sans_Telugu','Noto_Sans_Devanagari',system-ui,sans-serif]"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[90vh] overflow-y-auto bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.14)] [border-top:3px_solid_#E6C258] shadow-[0_24px_56px_-18px_rgba(4,24,22,0.45)] text-[#0A3D37]" style={{ maxWidth }}
          >
            <div
              className="pt-[18px] px-[22px] pb-[14px] [border-bottom:1px_solid_rgba(10,61,55,0.09)] flex items-start justify-between gap-[14px]"
            >
              <div>
                {eyebrow && (
                  <p
                    className="mt-0 mx-0 mb-[4px] text-[12.5px] font-bold tracking-[0.06em] uppercase text-[#966E1B]"
                  >
                    {eyebrow}
                  </p>
                )}
                <h3
                  id={titleId}
                  className="m-0 text-[22px] leading-[1.25] font-semibold tracking-[-0.018em] text-[#0A3D37]"
                >
                  {title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={onClose}
                className="w-[32px] h-[32px] rounded-full [border:1px_solid_rgba(10,61,55,0.12)] bg-[#F4F0E5] text-[#0A3D37] inline-flex items-center justify-center cursor-pointer flex-none p-0"
              >
                <X size={15} weight="bold" />
              </button>
            </div>
            <div className="pt-[20px] px-[22px] pb-[22px]">{children}</div>
            {footerNote && (
              <div
                className="py-[11px] px-[22px] bg-[#FBF9F4] [border-top:1px_solid_rgba(10,61,55,0.08)] text-[13.5px] text-[#3F484A]"
              >
                {footerNote}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
