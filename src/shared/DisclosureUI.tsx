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
import { darkGold, EASE, gold, green, grey, tight } from './theme'
import { useAnchoredPortal } from './useAnchoredPortal'
import { useDomTranslator, useLanguage } from './useI18n'

const fontStack =
  "'Figtree', 'Noto Sans Telugu', 'Noto Sans Devanagari', system-ui, sans-serif"

export function InfoTooltip({
  content,
  children,
  maxWidth = 270,
  style,
}: {
  content: ReactNode
  children: ReactNode
  maxWidth?: number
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
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 99990,
                  pointerEvents: 'none',
                }}
              >
                <div
                  ref={posRef}
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 12,
                    zIndex: 99990,
                    pointerEvents: 'none',
                  }}
                >
                  <motion.div
                    id={tipId}
                    role="tooltip"
                    initial={{ opacity: 0, y: -4, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      padding: '9px 12px',
                      borderRadius: 8,
                      background: 'rgba(6, 38, 34, 0.97)',
                      border: `1px solid ${gold}`,
                      color: '#FBF9F4',
                      fontFamily: fontStack,
                      fontSize: 13.5,
                      lineHeight: 1.45,
                      fontWeight: 500,
                      boxShadow: '0 12px 26px -14px rgba(4, 24, 22, 0.5)',
                    }}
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
      style={{ display: 'inline-flex', alignItems: 'center', ...style }}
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
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 99992,
                  pointerEvents: 'none',
                }}
              >
                <div
                  ref={posRef}
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 12,
                    zIndex: 99992,
                    pointerEvents: 'auto',
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: -5, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -5, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      padding: '14px 16px',
                      borderRadius: 8,
                      background: 'rgba(255, 255, 255, 0.99)',
                      border: '1px solid rgba(10, 61, 55, 0.12)',
                      borderTop: '2.5px solid #C4962B',
                      boxShadow: '0 18px 38px -18px rgba(6, 38, 34, 0.28)',
                      color: green,
                      fontFamily: fontStack,
                    }}
                  >
                    {title && (
                      <p
                        style={{
                          margin: '0 0 6px',
                          fontSize: 13.5,
                          lineHeight: 1.3,
                          fontWeight: 700,
                          color: darkGold,
                          letterSpacing: '0.02em',
                        }}
                      >
                        {title}
                      </p>
                    )}
                    <div style={{ fontSize: 14.5, lineHeight: 1.5, color: grey }}>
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
      style={{ display: fullWidth ? 'block' : 'inline-block', width: fullWidth ? '100%' : undefined }}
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
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 99994,
                  pointerEvents: 'none',
                }}
              >
                <div
                  ref={posRef}
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 12,
                    zIndex: 99994,
                    pointerEvents: 'auto',
                  }}
                >
                  <motion.div
                    id={popId}
                    role="dialog"
                    aria-label={title ?? label}
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      padding: '15px 16px',
                      borderRadius: 8,
                      background: '#FFFFFF',
                      border: '1px solid rgba(10, 61, 55, 0.14)',
                      borderTop: '2.5px solid #C4962B',
                      boxShadow: '0 20px 42px -18px rgba(6, 38, 34, 0.28)',
                      color: green,
                      fontFamily: fontStack,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 13.5,
                          fontWeight: 700,
                          color: darkGold,
                          letterSpacing: '0.01em',
                        }}
                      >
                        {title ?? label}
                      </span>
                      <button
                        type="button"
                        aria-label="Close details"
                        onClick={() => setOpen(false)}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          border: 0,
                          background: '#F4F0E5',
                          color: green,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          padding: 0,
                          flex: 'none',
                        }}
                      >
                        <X size={12} weight="bold" />
                      </button>
                    </div>
                    <div style={{ fontSize: 15, lineHeight: 1.5, color: '#1D1D1F' }}>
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
    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={popId}
        onClick={() => setOpen((v) => !v)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 7,
          padding: '6px 12px',
          borderRadius: 999,
          border: isDark
            ? open
              ? `1px solid ${gold}`
              : '1px solid rgba(230,194,88,0.34)'
            : open
              ? `1px solid ${darkGold}`
              : '1px solid rgba(10,61,55,0.16)',
          background: isDark
            ? open
              ? 'rgba(230,194,88,0.2)'
              : 'rgba(255,255,255,0.08)'
            : open
              ? '#FBF3DB'
              : 'rgba(255,255,255,0.84)',
          color: isDark ? gold : green,
          fontFamily: 'inherit',
          fontSize: 14,
          lineHeight: 1.3,
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        <Info
          aria-hidden="true"
          size={15}
          weight="duotone"
          style={{ color: isDark ? gold : darkGold, flex: 'none' }}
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
            style={{ overflow: 'hidden' }}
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
        style={{
          marginTop: compact ? 8 : 10,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: compact ? '4px 10px' : '6px 12px',
          borderRadius: 999,
          border: '1px solid rgba(10,61,55,0.14)',
          background: open ? '#0A3D37' : 'rgba(255,255,255,0.78)',
          color: open ? '#FBF9F4' : green,
          fontFamily: 'inherit',
          fontSize: compact ? 13 : 13.5,
          lineHeight: 1.3,
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        <span>{open ? (openLabel ?? 'Show less') : closedLabel}</span>
        <CaretDown
          aria-hidden="true"
          size={13}
          weight="bold"
          style={{
            color: open ? gold : darkGold,
            transition: 'transform 0.22s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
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
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99998,
            background: 'rgba(6, 38, 34, 0.54)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            boxSizing: 'border-box',
            fontFamily: fontStack,
          }}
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
            style={{
              width: '100%',
              maxWidth,
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#FFFFFF',
              borderRadius: 8,
              border: '1px solid rgba(10,61,55,0.14)',
              borderTop: `3px solid ${gold}`,
              boxShadow: '0 24px 56px -18px rgba(4, 24, 22, 0.45)',
              color: green,
            }}
          >
            <div
              style={{
                padding: '18px 22px 14px',
                borderBottom: '1px solid rgba(10,61,55,0.09)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                {eyebrow && (
                  <p
                    style={{
                      margin: '0 0 4px',
                      fontSize: 12.5,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: darkGold,
                    }}
                  >
                    {eyebrow}
                  </p>
                )}
                <h3
                  id={titleId}
                  style={{
                    margin: 0,
                    fontSize: 22,
                    lineHeight: 1.25,
                    fontWeight: 600,
                    letterSpacing: tight,
                    color: green,
                  }}
                >
                  {title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={onClose}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: '1px solid rgba(10,61,55,0.12)',
                  background: '#F4F0E5',
                  color: green,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flex: 'none',
                  padding: 0,
                }}
              >
                <X size={15} weight="bold" />
              </button>
            </div>
            <div style={{ padding: '20px 22px 22px' }}>{children}</div>
            {footerNote && (
              <div
                style={{
                  padding: '11px 22px',
                  background: '#FBF9F4',
                  borderTop: '1px solid rgba(10,61,55,0.08)',
                  fontSize: 13.5,
                  color: grey,
                }}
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
