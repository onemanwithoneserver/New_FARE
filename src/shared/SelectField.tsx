import { CaretDown, Check } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { darkGold, EASE, green, grey } from './theme'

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
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const autoId = useId()
  const menuId = `${id ?? autoId}-menu`

  const active = options.find((opt) => opt.value === value)
  const displayLabel = active?.label ?? placeholder ?? options[0]?.label ?? ''
  const isPlaceholder = !active && Boolean(placeholder)

  useEffect(() => {
    if (!open) return
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleOther = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string }>).detail
      if (detail?.id !== menuId) setOpen(false)
    }
    const handleEsc = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside, { passive: true })
    document.addEventListener('keydown', handleEsc)
    window.addEventListener('fare-select-open', handleOther)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
      document.removeEventListener('keydown', handleEsc)
      window.removeEventListener('fare-select-open', handleOther)
    }
  }, [open, menuId])

  const toggle = () => {
    const next = !open
    if (next) {
      window.dispatchEvent(new CustomEvent('fare-select-open', { detail: { id: menuId } }))
    }
    setOpen(next)
  }

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        window.dispatchEvent(new CustomEvent('fare-select-open', { detail: { id: menuId } }))
        setOpen(true)
        requestAnimationFrame(() => {
          const idx = Math.max(0, options.findIndex((o) => o.value === value))
          itemRefs.current[idx]?.focus()
        })
      }
    }
  }

  const onOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      itemRefs.current[(idx + 1) % options.length]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      itemRefs.current[(idx - 1 + options.length) % options.length]?.focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      itemRefs.current[0]?.focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      itemRefs.current[options.length - 1]?.focus()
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

      <AnimatePresence>
        {open && (
          <motion.ul
            id={menuId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE }}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: variant === 'inline' ? 'calc(100% + 12px)' : 'calc(100% + 6px)',
              minWidth: variant === 'inline' ? 210 : '100%',
              maxHeight: 268,
              overflowY: 'auto',
              zIndex: 120,
              margin: 0,
              padding: 6,
              listStyle: 'none',
              background: '#FFFFFF',
              borderRadius: 8,
              border: '1px solid rgba(10,61,55,0.14)',
              boxShadow: '0 12px 28px -16px rgba(6,38,34,0.2)',
              boxSizing: 'border-box',
            }}
          >
            {options.map((opt, idx) => {
              const selected = opt.value === value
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
                      padding: '9px 11px',
                      background: selected ? '#EBF3F0' : 'transparent',
                      color: green,
                      fontFamily: 'inherit',
                      fontSize: 15.5,
                      lineHeight: 1.35,
                      fontWeight: selected ? 600 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <span>{opt.label}</span>
                    {selected && <Check aria-hidden="true" size={15} weight="bold" style={{ color: darkGold, flex: 'none' }} />}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
