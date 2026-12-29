import { CaretDown, Check, MagnifyingGlass, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { darkGold, EASE, green, grey } from './theme'
import { useDomTranslator, useLanguage } from './useI18n'

export interface SelectOption {
  value: string
  label: string
}

interface SelectFieldProps {
  id?: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  placeholder?: string
  variant?: 'field' | 'inline'
  ariaLabel?: string
}

interface AnchorBox {
  top: number
  bottom: number
  left: number
  width: number
  viewportWidth: number
  viewportHeight: number
}

function measureTrigger(el: HTMLElement | null): AnchorBox {
  if (!el || typeof window === 'undefined') {
    return { top: 0, bottom: 0, left: 12, width: 240, viewportWidth: 1280, viewportHeight: 800 }
  }
  const rect = el.getBoundingClientRect()
  return {
    top: rect.top,
    bottom: rect.bottom,
    left: rect.left,
    width: rect.width,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
  }
}

export function SelectField({
  id,
  value,
  options,
  onChange,
  placeholder,
  variant = 'field',
  ariaLabel,
}: SelectFieldProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [anchor, setAnchor] = useState<AnchorBox>({
    top: 0,
    bottom: 0,
    left: 12,
    width: 240,
    viewportWidth: 1280,
    viewportHeight: 800,
  })
  const { language } = useLanguage()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const autoId = useId()
  const menuId = `${id ?? autoId}-menu`
  const isCombobox = options.length > 8

  useDomTranslator(menuRef, language, open ? `open-${query}` : 'closed')

  const active = options.find((opt) => opt.value === value)
  const displayLabel = active?.label ?? placeholder ?? options[0]?.label ?? ''
  const isPlaceholder = !active && Boolean(placeholder)

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!isCombobox || !q) return options
    return options.filter(
      (opt) => opt.label.toLowerCase().includes(q) || opt.value.toLowerCase().includes(q),
    )
  }, [options, query, isCombobox])

  useEffect(() => {
    if (open && isCombobox) {
      const frame = requestAnimationFrame(() => {
        searchRef.current?.focus()
      })
      return () => cancelAnimationFrame(frame)
    }
  }, [open, isCombobox])

  useEffect(() => {
    if (!open) return
    const closeMenu = () => {
      setOpen(false)
      setQuery('')
      setActiveIndex(0)
    }
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node
      const inTrigger = rootRef.current?.contains(target)
      const inMenu = menuRef.current?.contains(target)
      if (!inTrigger && !inMenu) {
        closeMenu()
      }
    }
    const handleOther = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string }>).detail
      if (detail?.id !== menuId) closeMenu()
    }
    const handleEsc = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
        triggerRef.current?.focus()
      }
    }
    const handleReposition = () => {
      setAnchor(measureTrigger(triggerRef.current))
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside, { passive: true })
    document.addEventListener('keydown', handleEsc)
    window.addEventListener('fare-select-open', handleOther)
    window.addEventListener('resize', handleReposition)
    window.addEventListener('scroll', handleReposition, { passive: true })
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
      document.removeEventListener('keydown', handleEsc)
      window.removeEventListener('fare-select-open', handleOther)
      window.removeEventListener('resize', handleReposition)
      window.removeEventListener('scroll', handleReposition)
    }
  }, [open, menuId])

  const toggle = () => {
    const next = !open
    setQuery('')
    setActiveIndex(0)
    if (next) {
      setAnchor(measureTrigger(triggerRef.current))
      window.dispatchEvent(new CustomEvent('fare-select-open', { detail: { id: menuId } }))
    }
    setOpen(next)
  }

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        setQuery('')
        setActiveIndex(0)
        setAnchor(measureTrigger(triggerRef.current))
        window.dispatchEvent(new CustomEvent('fare-select-open', { detail: { id: menuId } }))
        setOpen(true)
        if (!isCombobox) {
          requestAnimationFrame(() => {
            const idx = Math.max(0, options.findIndex((o) => o.value === value))
            itemRefs.current[idx]?.focus()
          })
        }
      }
    }
  }

  const onSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (filteredOptions.length === 0) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filteredOptions.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const chosen = filteredOptions[activeIndex] ?? filteredOptions[0]
      if (chosen) {
        onChange(chosen.value)
        setQuery('')
        setActiveIndex(0)
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
  }

  const onOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      itemRefs.current[(idx + 1) % filteredOptions.length]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      itemRefs.current[(idx - 1 + filteredOptions.length) % filteredOptions.length]?.focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      itemRefs.current[0]?.focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      itemRefs.current[filteredOptions.length - 1]?.focus()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
    }
  }

  const triggerStyle: CSSProperties =
    variant === 'field'
      ? {
          boxSizing: 'border-box',
          width: '100%',
          fontFamily: 'inherit',
          fontSize: 16.5,
          lineHeight: 1.4,
          fontWeight: 500,
          color: isPlaceholder ? grey : green,
          background: '#FFFFFF',
          border: open ? `1px solid ${green}` : '1px solid rgba(10,61,55,0.14)',
          borderRadius: 8,
          padding: '12px 14px',
          minHeight: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          textAlign: 'left',
          cursor: 'pointer',
          boxShadow: open ? '0 0 0 3px rgba(10,61,55,0.08)' : 'none',
        }
      : {
          boxSizing: 'border-box',
          width: '100%',
          fontFamily: 'inherit',
          fontSize: 16,
          lineHeight: 1.4,
          fontWeight: 600,
          color: isPlaceholder ? grey : green,
          background: 'transparent',
          border: 0,
          borderRadius: 4,
          padding: '2px 0',
          minHeight: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          textAlign: 'left',
          cursor: 'pointer',
        }

  const cols = 1
  const desiredWidth = Math.max(anchor.width, variant === 'inline' ? 228 : anchor.width)
  const menuWidth = Math.min(desiredWidth, anchor.viewportWidth - 24)
  const leftPos = Math.max(12, Math.min(anchor.left, anchor.viewportWidth - menuWidth - 12))

  const rows = Math.max(1, filteredOptions.length)
  const estHeight = (isCombobox ? 50 : 0) + rows * 36 + 16
  const spaceBelow = anchor.viewportHeight - anchor.bottom - 12
  const spaceAbove = anchor.top - 12
  const openUp = spaceBelow < estHeight && spaceAbove > spaceBelow
  const gapY = variant === 'inline' ? 10 : 6
  const topPos = openUp
    ? Math.max(12, anchor.top - estHeight - gapY)
    : Math.min(anchor.bottom + gapY, Math.max(12, anchor.viewportHeight - estHeight - 12))

  const portalMenu =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <div
                ref={menuRef}
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 99999,
                  pointerEvents: 'none',
                }}
              >
                <motion.div
                  id={menuId}
                  role="listbox"
                  className="fare-portal-menu"
                  initial={{ opacity: 0, y: openUp ? 6 : -6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: openUp ? 6 : -6, scale: 0.985 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  style={{
                    position: 'fixed',
                    left: leftPos,
                    top: topPos,
                    width: menuWidth,
                    zIndex: 99999,
                    background: 'rgba(255, 255, 255, 0.98)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    borderRadius: 8,
                    border: '1px solid rgba(10,61,55,0.14)',
                    boxShadow: '0 14px 32px -16px rgba(6,38,34,0.22)',
                    boxSizing: 'border-box',
                    pointerEvents: 'auto',
                    fontFamily: "'Figtree', 'Noto Sans Telugu', 'Noto Sans Devanagari', system-ui, sans-serif",
                  }}
                >
                  {isCombobox && (
                    <div
                      style={{
                        padding: '8px 8px 6px',
                        borderBottom: '1px solid rgba(10,61,55,0.1)',
                      }}
                    >
                      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <MagnifyingGlass
                          aria-hidden="true"
                          size={15}
                          weight="bold"
                          style={{
                            position: 'absolute',
                            left: 10,
                            color: '#5E7471',
                            pointerEvents: 'none',
                          }}
                        />
                        <input
                          ref={searchRef}
                          type="text"
                          role="combobox"
                          aria-expanded={open}
                          aria-controls={`${menuId}-grid`}
                          aria-label={ariaLabel ? `Search ${ariaLabel}` : 'Search options'}
                          value={query}
                          onChange={(e) => {
                            setQuery(e.target.value)
                            setActiveIndex(0)
                          }}
                          onKeyDown={onSearchKeyDown}
                          placeholder="Search..."
                          style={{
                            width: '100%',
                            height: 36,
                            boxSizing: 'border-box',
                            padding: '0 30px 0 32px',
                            borderRadius: 8,
                            border: '1px solid rgba(10,61,55,0.14)',
                            background: '#FBF9F4',
                            color: green,
                            fontFamily: 'inherit',
                            fontSize: 14,
                            fontWeight: 500,
                            outline: 'none',
                          }}
                        />
                        {query && (
                          <button
                            type="button"
                            aria-label="Clear search"
                            onClick={() => {
                              setQuery('')
                              setActiveIndex(0)
                              searchRef.current?.focus()
                            }}
                            style={{
                              position: 'absolute',
                              right: 7,
                              width: 20,
                              height: 20,
                              border: 0,
                              borderRadius: 999,
                              background: '#E7DFCC',
                              color: green,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                              padding: 0,
                            }}
                          >
                            <X aria-hidden="true" size={11} weight="bold" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <ul
                    id={`${menuId}-grid`}
                    style={{
                      margin: 0,
                      padding: 6,
                      listStyle: 'none',
                      display: 'grid',
                      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                      gap: 4,
                    }}
                  >
                    {filteredOptions.length === 0 ? (
                      <li
                        role="presentation"
                        style={{
                          gridColumn: '1 / -1',
                          padding: '12px 10px',
                          textAlign: 'center',
                          fontSize: 14,
                          color: grey,
                          fontWeight: 500,
                        }}
                      >
                        No matches found
                      </li>
                    ) : (
                      filteredOptions.map((opt, idx) => {
                        const selected = opt.value === value
                        const highlighted = isCombobox && idx === activeIndex && !selected
                        return (
                          <li key={`${opt.value}-${opt.label}`} role="presentation" style={{ listStyle: 'none' }}>
                            <button
                              ref={(el) => {
                                itemRefs.current[idx] = el
                              }}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              className={selected ? 'fare-select-opt selected' : 'fare-select-opt'}
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={() => {
                                onChange(opt.value)
                                setOpen(false)
                                triggerRef.current?.focus()
                              }}
                              onKeyDown={(e) => onOptionKeyDown(e, idx)}
                              style={{
                                width: '100%',
                                boxSizing: 'border-box',
                                border: 0,
                                borderRadius: 4,
                                padding: '8px 10px',
                                background: selected ? '#EBF3F0' : highlighted ? '#F4F0E5' : 'transparent',
                                color: green,
                                fontFamily: 'inherit',
                                fontSize: 14.5,
                                lineHeight: 1.35,
                                fontWeight: selected ? 600 : 500,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 8,
                                textAlign: 'left',
                                cursor: 'pointer',
                              }}
                            >
                              <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {opt.label}
                              </span>
                              {selected && (
                                <Check aria-hidden="true" size={14} weight="bold" style={{ color: darkGold, flex: 'none' }} />
                              )}
                            </button>
                          </li>
                        )
                      })
                    )}
                  </ul>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null

  return (
    <div ref={rootRef} className="fare-select" style={{ position: 'relative', width: '100%' }}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className={variant === 'field' ? 'fare-field fare-select-trigger' : 'fare-select-inline'}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={ariaLabel}
        onClick={toggle}
        onKeyDown={onTriggerKeyDown}
        style={triggerStyle}
      >
        <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {displayLabel}
        </span>
        <CaretDown
          aria-hidden="true"
          size={16}
          weight="bold"
          style={{
            flex: 'none',
            color: open ? darkGold : '#5E7471',
            transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>
      {portalMenu}
    </div>
  )
}
