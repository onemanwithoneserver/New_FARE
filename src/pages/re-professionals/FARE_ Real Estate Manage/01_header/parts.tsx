import {
  BookOpenText,
  Briefcase,
  ChalkboardTeacher,
  Compass,
  Handshake,
  Target,
  TrendUp,
  UserCheck,
  UsersThree,
} from '@phosphor-icons/react'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { FareLogoMark } from '../../../../components/FareLogoMark'
import { darkGold, EASE, gold, green, sandMist } from '../../../../shared/theme'
import { SmartLink } from '../../../../shared/SmartLink'
import { languages, loginHref, navItems, type HeaderProps } from './data'

const dropdownIcons: Record<string, ReactNode> = {
  'Find a Job': <Briefcase size={16} weight="duotone" />,
  'Find Freelance Work': <Compass size={16} weight="duotone" />,
  Practice: <Target size={16} weight="duotone" />,
  Learn: <BookOpenText size={16} weight="duotone" />,
  'Hire an Employee': <UserCheck size={16} weight="duotone" />,
  'Hire a Channel Partner': <Handshake size={16} weight="duotone" />,
  'Hire a Trainer': <ChalkboardTeacher size={16} weight="duotone" />,
  'Improve Team Performance': <TrendUp size={16} weight="duotone" />,
  'Hire Associates & Leads': <UsersThree size={16} weight="duotone" />,
}

export function HeaderShell({
  isScrolled = false,
  nav,
  actions,
}: {
  isScrolled?: boolean
  nav: ReactNode
  actions: ReactNode
}) {
  return (
    <header
      className={isScrolled ? 'hd is-scrolled' : 'hd'}
      style={{
        maxWidth: 1296,
        margin: '0 auto',
        boxSizing: 'border-box',
        background: isScrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(18px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(18px)' : 'none',
        borderRadius: 999,
        boxShadow: isScrolled
          ? '0 0 0 1.5px rgba(10,61,55,0.22), 0 18px 40px -14px rgba(6,38,34,0.26)'
          : 'none',
        padding: isScrolled ? '9px 14px 9px 18px' : '8px 4px',
        transition: 'background-color 0.25s ease, box-shadow 0.25s ease, padding 0.25s ease',
      }}
    >
      <div className="hd-inner">
        <motion.div
          layout
          transition={{ duration: 0.34, ease: EASE }}
          className="hd-logo-slot"
        >
          <SmartLink
            href="/"
            className="hlogo-link"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 999,
              background: 'transparent',
              padding: 0,
              transition: 'opacity 0.2s ease, transform 0.22s ease',
            }}
          >
            <motion.div
              animate={{ scale: isScrolled ? 0.9 : 1 }}
              transition={{ duration: 0.22, ease: EASE }}
              style={{ display: 'inline-flex' }}
            >
              <FareLogoMark style={{ width: isScrolled ? 88 : 98 }} />
            </motion.div>
          </SmartLink>
        </motion.div>

        <div className="hd-nav-slot">{nav}</div>
        <div className="hd-actions-slot">{actions}</div>
      </div>
    </header>
  )
}

const linkStyle: CSSProperties = {
  color: green,
  textDecoration: 'none',
  padding: '9px 14px',
  borderRadius: 999,
  transition: 'background-color 0.2s ease, color 0.2s ease',
}

export function MainNav({
  className,
  openMenu,
  onToggleMenu,
  currentPath = '/',
  navId = 'mainnav',
}: Pick<HeaderProps, 'openMenu' | 'onToggleMenu' | 'currentPath'> & { className: string; navId?: string }) {
  return (
    <nav
      id={navId}
      aria-label="Main"
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', gap: '0 4px', margin: '0 -10px', fontSize: 15.5, lineHeight: '24px', fontWeight: 600 }}
    >
      {navItems.map((item) => {
        if ('links' in item) {
          const hasActiveChild = item.links.some((link) => link.href.endsWith(currentPath) && currentPath !== '/')
          return (
            <div key={item.id} className={openMenu === item.id ? 'hsub on' : 'hsub'}>
              <button
                type="button"
                className="hsb"
                onClick={() => onToggleMenu(item.id)}
                aria-expanded={openMenu === item.id}
                aria-controls={item.id}
                style={{ background: openMenu === item.id || hasActiveChild ? sandMist : 'transparent' }}
              >
                <span>{item.label}</span>
                <ChevronDown
                  aria-hidden="true"
                  size={15}
                  strokeWidth={2.2}
                  style={{
                    flex: 'none',
                    display: 'block',
                    transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
                    transform: openMenu === item.id ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>
              <AnimatePresence>
                {openMenu === item.id && (
                  <motion.div
                    id={item.id}
                    className="hsp"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}
                  >
                    {item.links.map((link) => {
                      const isCurrentLink = currentPath !== '/' && link.href.endsWith(currentPath)
                      return (
                        <SmartLink
                          key={link.href}
                          href={link.href}
                          aria-current={isCurrentLink ? 'page' : undefined}
                          className="hsp-item"
                          style={isCurrentLink ? { background: gold, color: green } : undefined}
                        >
                          <span className="hsp-icon" aria-hidden="true">
                            {dropdownIcons[link.label]}
                          </span>
                          <span>{link.label}</span>
                        </SmartLink>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        }
        const isCurrent = item.href === currentPath
        return (
          <SmartLink
            key={item.label}
            href={item.href}
            className="hlink"
            aria-current={isCurrent ? 'page' : undefined}
            style={{ ...linkStyle, background: isCurrent ? sandMist : 'transparent' }}
          >
            {item.label}
          </SmartLink>
        )
      })}
    </nav>
  )
}

export function LanguageSwitch({
  language,
  onLanguage,
  openMenu,
  onToggleMenu,
  compact,
  menuId = 'lang-menu',
}: Pick<HeaderProps, 'language' | 'onLanguage' | 'openMenu' | 'onToggleMenu'> & { compact?: boolean; menuId?: string }) {
  const isOpen = openMenu === 'lang'
  const active = languages.find((l) => l.code === language) ?? languages[0]
  const triggerRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])

  const onTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!isOpen) {
        onToggleMenu('lang')
        requestAnimationFrame(() => {
          const idx = Math.max(0, languages.findIndex((l) => l.code === language))
          itemRefs.current[idx]?.focus()
        })
      }
    }
  }

  const onItemKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      itemRefs.current[(index + 1) % languages.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      itemRefs.current[(index - 1 + languages.length) % languages.length]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      itemRefs.current[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      itemRefs.current[languages.length - 1]?.focus()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onToggleMenu('lang')
      triggerRef.current?.focus()
    }
  }

  return (
    <div className="hlang" style={{ position: 'relative', flex: 'none' }}>
      <button
        ref={triggerRef}
        type="button"
        className={isOpen ? 'hlang-btn open' : 'hlang-btn'}
        aria-label="Language"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => onToggleMenu('lang')}
        onKeyDown={onTriggerKeyDown}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: compact ? 6 : 8,
          boxSizing: 'border-box',
          border: 0,
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontSize: compact ? 14 : 15,
          fontWeight: 600,
          lineHeight: '22px',
          padding: compact ? '8px 10px' : '9px 13px 9px 12px',
          borderRadius: 999,
          color: green,
          background: isOpen ? '#ECE6D6' : '#F4F0E5',
          boxShadow: isOpen ? 'inset 0 0 0 1px rgba(10,61,55,0.22)' : 'inset 0 0 0 1px rgba(10,61,55,0.09)',
          transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
        }}
      >
        <Globe aria-hidden="true" size={16} strokeWidth={1.9} style={{ color: darkGold, flex: 'none', display: 'block' }} />
        <span lang={active.code} data-no-translate="true" className={compact ? 'hlang-code' : undefined}>
          {compact ? active.short : active.name}
        </span>
        <ChevronDown
          aria-hidden="true"
          size={14}
          strokeWidth={2.2}
          style={{
            flex: 'none',
            display: 'block',
            opacity: 0.78,
            transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id={menuId}
            role="listbox"
            aria-label="Language"
            data-no-translate="true"
            className="hlang-menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE }}
            style={{
              position: 'absolute',
              right: 0,
              top: 'calc(100% + 10px)',
              zIndex: 9999,
              margin: 0,
              padding: 6,
              minWidth: 164,
              listStyle: 'none',
              background: '#FFFFFF',
              borderRadius: 8,
              boxShadow: '0 0 0 1px rgba(10,61,55,0.1), 0 14px 32px -14px rgba(10,61,55,0.2)',
              boxSizing: 'border-box',
            }}
          >
            {languages.map(({ code, name }, index) => {
              const selected = language === code
              return (
                <li key={code} role="presentation" style={{ listStyle: 'none' }}>
                  <button
                    ref={(el) => {
                      itemRefs.current[index] = el
                    }}
                    type="button"
                    role="option"
                    lang={code}
                    aria-selected={selected}
                    className={selected ? 'hlang-opt selected' : 'hlang-opt'}
                    onClick={() => {
                      onLanguage(code)
                      triggerRef.current?.focus()
                    }}
                    onKeyDown={(e) => onItemKeyDown(e, index)}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      border: 0,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      fontSize: 15,
                      lineHeight: '22px',
                      fontWeight: 600,
                      padding: '9px 12px',
                      borderRadius: 4,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      textAlign: 'left',
                      color: green,
                      background: selected ? '#EDF4F1' : 'transparent',
                      transition: 'background-color 0.16s ease, color 0.16s ease',
                    }}
                  >
                    <span>{name}</span>
                    {selected && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.16, ease: EASE }}
                        style={{ display: 'inline-flex', alignItems: 'center', color: darkGold }}
                      >
                        <Check size={15} strokeWidth={2.5} />
                      </motion.span>
                    )}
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

export function LoginLink() {
  return (
    <a
      href={loginHref}
      className="hlogin fare-shimmer-btn"
      style={{
        flex: 'none',
        position: 'relative',
        overflow: 'hidden',
        color: '#FFFFFF',
        background: `linear-gradient(135deg, ${green} 0%, #12544C 100%)`,
        textDecoration: 'none',
        fontSize: 15,
        fontWeight: 600,
        lineHeight: '22px',
        padding: '9px 20px',
        borderRadius: 999,
        whiteSpace: 'nowrap',
        transition: 'background-color 0.2s ease, transform 0.2s ease',
      }}
    >
      Log in
    </a>
  )
}
