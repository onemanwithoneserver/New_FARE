import { CaretDown, Check, MagnifyingGlass, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { EASE } from './theme'
import { useAnchoredPortal } from './useAnchoredPortal'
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
  const { language } = useLanguage()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const posRef = useRef<HTMLDivElement>(null)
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
    setQuery('')
    setActiveIndex(0)
    if (next) {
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

  const triggerClass =
    variant === 'field'
      ? `box-border w-full [font-family:inherit] text-[16.5px] leading-[1.4] font-medium ${isPlaceholder ? 'text-[#3F484A]' : 'text-[#0A3D37]'} bg-[#FFFFFF] ${open ? '[border:1px_solid_#0A3D37] shadow-[0_0_0_3px_rgba(10,61,55,0.08)]' : '[border:1px_solid_rgba(10,61,55,0.14)] shadow-none'} rounded-[8px] py-[12px] px-[14px] min-h-[48px] flex items-center justify-between gap-[10px] text-left cursor-pointer`
      : `box-border w-full [font-family:inherit] text-[16px] leading-[1.4] font-semibold ${isPlaceholder ? 'text-[#3F484A]' : 'text-[#0A3D37]'} bg-transparent border-0 rounded-[4px] py-[2px] px-0 min-h-[28px] flex items-center justify-between gap-[8px] text-left cursor-pointer`

  const cols = 1
  const rows = Math.max(1, filteredOptions.length)
  const estHeight = (isCombobox ? 50 : 0) + rows * 36 + 16
  const gapY = variant === 'inline' ? 10 : 6

  useAnchoredPortal({
    open,
    anchorRef: triggerRef,
    posRef,
    clipRef: menuRef,
    minWidth: variant === 'inline' ? 228 : 0,
    align: 'left',
    gapY,
    estHeight,
    clipToScroller: true,
    layoutKey: `${filteredOptions.length}-${isCombobox ? 1 : 0}`,
  })

  const portalMenu =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <div
                ref={menuRef}
                className="fixed inset-0 z-[99999] pointer-events-none"
              >
                <div
                  ref={posRef}
                  className="fixed left-[12px] top-0 z-[99999] pointer-events-auto"
                >
                  <motion.div
                    id={menuId}
                    role="listbox"
                    className="fare-portal-menu w-full bg-[rgba(255,255,255,0.98)] [backdrop-filter:blur(16px)] [-webkit-backdrop-filter:blur(16px)] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.14)] shadow-[0_14px_32px_-16px_rgba(6,38,34,0.22)] box-border [font-family:'Figtree','Noto_Sans_Telugu','Noto_Sans_Devanagari',system-ui,sans-serif]"
                    initial={{ opacity: 0, y: -4, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.985 }}
                    transition={{ duration: 0.16, ease: EASE }}
                  >
                  {isCombobox && (
                    <div
                      className="pt-[8px] px-[8px] pb-[6px] [border-bottom:1px_solid_rgba(10,61,55,0.1)]"
                    >
                      <div className="relative flex items-center">
                        <MagnifyingGlass
                          aria-hidden="true"
                          size={15}
                          weight="bold"
                          className="absolute left-[10px] text-[#5E7471] pointer-events-none"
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
                          className="w-full h-[36px] box-border pt-0 pr-[30px] pb-0 pl-[32px] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.14)] bg-[#FBF9F4] text-[#0A3D37] [font-family:inherit] text-[14px] font-medium [outline:none]"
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
                            className="absolute right-[7px] w-[20px] h-[20px] border-0 rounded-full bg-[#E7DFCC] text-[#0A3D37] inline-flex items-center justify-center cursor-pointer p-0"
                          >
                            <X aria-hidden="true" size={11} weight="bold" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <ul
                    id={`${menuId}-grid`}
                    className="m-0 p-[6px] list-none grid gap-[4px]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                  >
                    {filteredOptions.length === 0 ? (
                      <li
                        role="presentation"
                        className="col-span-full py-[12px] px-[10px] text-center text-[14px] text-[#3F484A] font-medium"
                      >
                        No matches found
                      </li>
                    ) : (
                      filteredOptions.map((opt, idx) => {
                        const selected = opt.value === value
                        const highlighted = isCombobox && idx === activeIndex && !selected
                        return (
                          <li key={`${opt.value}-${opt.label}`} role="presentation" className="list-none">
                            <button
                              ref={(el) => {
                                itemRefs.current[idx] = el
                              }}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              className={`${selected ? 'fare-select-opt selected bg-[#EBF3F0]' : highlighted ? 'fare-select-opt bg-[#F4F0E5]' : 'fare-select-opt bg-transparent'} w-full box-border border-0 rounded-[4px] py-[8px] px-[10px] text-[#0A3D37] [font-family:inherit] text-[14.5px] leading-[1.35] flex items-center justify-between gap-[8px] text-left cursor-pointer ${(selected) ? "font-semibold" : "font-medium"}`}
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={() => {
                                onChange(opt.value)
                                setOpen(false)
                                triggerRef.current?.focus()
                              }}
                              onKeyDown={(e) => onOptionKeyDown(e, idx)}
                            >
                              <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">
                                {opt.label}
                              </span>
                              {selected && (
                                <Check aria-hidden="true" size={14} weight="bold" className="text-[#966E1B] flex-none" />
                              )}
                            </button>
                          </li>
                        )
                      })
                    )}
                  </ul>
                  </motion.div>
                </div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null

  return (
    <div ref={rootRef} className="fare-select relative w-full">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className={`${variant === 'field' ? 'fare-field fare-select-trigger' : 'fare-select-inline'} ${triggerClass}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={ariaLabel}
        onClick={toggle}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">
          {displayLabel}
        </span>
        <CaretDown
          aria-hidden="true"
          size={16}
          weight="bold"
          className={`flex-none [transition:transform_0.22s_cubic-bezier(0.22,1,0.36,1),color_0.2s_ease] ${(open) ? "text-[#966E1B]" : "text-[#5E7471]"} ${(open) ? "[transform:rotate(180deg)]" : "[transform:rotate(0deg)]"}`}
        />
      </button>
      {portalMenu}
    </div>
  )
}
