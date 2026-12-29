import {
  ArrowRight,
  BookOpenText,
  Briefcase,
  CaretDown,
  ChalkboardTeacher,
  Check,
  Compass,
  Globe,
  Handshake,
  List,
  SignIn,
  Target,
  TrendUp,
  UserCheck,
  UsersThree,
  X,
} from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { FareLogoMark } from '../../../../components/FareLogoMark'
import { resolveInternalPage, usePageNavigation } from '../../../../shared/navigation'
import { darkGold, EASE, gold, green, sandMist } from '../../../../shared/theme'
import { SmartLink } from '../../../../shared/SmartLink'
import { contactItem, languages, loginHref, navItems, type HeaderProps } from './data'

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
  compact = false,
  nav,
  actions,
  drawer,
}: {
  isScrolled?: boolean
  compact?: boolean
  nav?: ReactNode
  actions: ReactNode
  drawer?: ReactNode
}) {
  const headerClass = [isScrolled ? 'hd is-scrolled' : 'hd', compact ? 'hd-compact' : ''].filter(Boolean).join(' ')
  return (
    <header
      className={headerClass}
      style={{
        width: '100%',
        maxWidth: isScrolled ? (compact ? 500 : 800) : 1296,
        margin: '0 auto',
        boxSizing: 'border-box',
        background: isScrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(18px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(18px)' : 'none',
        borderRadius: 999,
        border: isScrolled ? '1px solid rgba(10,61,55,0.14)' : '1px solid transparent',
        boxShadow: isScrolled
          ? '0 8px 22px -12px rgba(6,38,34,0.2)'
          : 'none',
        padding: isScrolled ? (compact ? '4px 10px' : '5px 12px 5px 16px') : compact ? '3px 4px' : '4px 4px',
        transition: 'background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, padding 0.25s ease, max-width 0.28s ease',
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
              animate={{ scale: isScrolled ? (compact ? 0.92 : 0.9) : 1 }}
              transition={{ duration: 0.22, ease: EASE }}
              style={{ display: 'inline-flex' }}
            >
              <FareLogoMark style={{ width: compact ? (isScrolled ? 66 : 72) : isScrolled ? 76 : 84 }} />
            </motion.div>
          </SmartLink>
        </motion.div>

        {nav && <div className="hd-nav-slot">{nav}</div>}
        <div className="hd-actions-slot">{actions}</div>
      </div>
      {drawer}
    </header>
  )
}

export function HamburgerButton({
  openMenu,
  onToggleMenu,
}: Pick<HeaderProps, 'openMenu' | 'onToggleMenu'>) {
  const isOpen = openMenu === 'mob'
  return (
    <button
      type="button"
      className="hmenu-btn hmob"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="mob-nav-drawer"
      onClick={() => onToggleMenu('mob')}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 34,
        height: 34,
        borderRadius: '50%',
        border: isOpen ? '1px solid rgba(10,61,55,0.22)' : '1px solid rgba(10,61,55,0.1)',
        background: isOpen ? green : '#F4F0E5',
        color: isOpen ? '#FFFFFF' : green,
        cursor: 'pointer',
        flex: 'none',
      }}
    >
      {isOpen ? <X aria-hidden="true" size={18} weight="bold" /> : <List aria-hidden="true" size={19} weight="bold" />}
    </button>
  )
}

export function MobileNavDrawer({
  openMenu,
  onClose,
  currentPath = '/',
}: {
  openMenu: string | null
  onClose: () => void
  currentPath?: string
}) {
  const { activePage } = usePageNavigation()
  const isHrefActive = (href: string) =>
    resolveInternalPage(href)?.page === activePage || (currentPath !== '/' && href.endsWith(currentPath))

  const [expandedGroup, setExpandedGroup] = useState<string | null>(() => {
    const activeGroup = navItems.find(
      (item) => 'links' in item && item.links.some((link) => resolveInternalPage(link.href)?.page === activePage || (currentPath !== '/' && link.href.endsWith(currentPath))),
    )
    return activeGroup && 'id' in activeGroup ? activeGroup.id : 'prosub'
  })

  return (
    <AnimatePresence>
      {openMenu === 'mob' && (
        <motion.nav
          id="mob-nav-drawer"
          aria-label="Mobile navigation"
          className="hmob hmob-panel"
          initial={{ opacity: 0, y: -8, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.985 }}
          transition={{ duration: 0.2, ease: EASE }}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 'calc(100% + 10px)',
            zIndex: 9999,
            background: '#FFFFFF',
            borderRadius: 8,
            border: '1px solid rgba(10,61,55,0.12)',
            borderTop: '2.5px solid #C4962B',
            boxShadow: '0 18px 40px -18px rgba(6,38,34,0.24)',
            padding: 8,
            boxSizing: 'border-box',
          }}
        >
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 4 }}>
            {navItems.map((item) => {
              if ('links' in item) {
                const isGroupOpen = expandedGroup === item.id
                const hasActiveChild = item.links.some((link) => isHrefActive(link.href))
                return (
                  <li key={item.id} style={{ listStyle: 'none' }}>
                    <button
                      type="button"
                      aria-expanded={isGroupOpen}
                      onClick={() => setExpandedGroup((curr) => (curr === item.id ? null : item.id))}
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        border: 0,
                        borderRadius: 8,
                        padding: '9px 12px',
                        background: hasActiveChild || isGroupOpen ? sandMist : 'transparent',
                        color: hasActiveChild || isGroupOpen ? '#966E1B' : green,
                        fontFamily: 'inherit',
                        fontSize: 15,
                        fontWeight: 600,
                        lineHeight: 1.35,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span>{item.label}</span>
                      <CaretDown
                        aria-hidden="true"
                        size={15}
                        weight="bold"
                        style={{
                          transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
                          transform: isGroupOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          color: darkGold,
                        }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isGroupOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div style={{ padding: '4px 0 4px 4px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 4 }}>
                            {item.links.map((link) => {
                              const isCurrentLink = isHrefActive(link.href)
                              return (
                                <SmartLink
                                  key={link.href}
                                  href={link.href}
                                  aria-current={isCurrentLink ? 'page' : undefined}
                                  className="hsp-item"
                                  onClick={onClose}
                                  style={isCurrentLink ? { background: gold, color: green } : undefined}
                                >
                                  <span className="hsp-icon" aria-hidden="true">
                                    {dropdownIcons[link.label]}
                                  </span>
                                  <span style={{ flex: 1, minWidth: 0 }}>{link.label}</span>
                                  <span className="hsp-arrow" aria-hidden="true">
                                    <ArrowRight size={14} weight="bold" />
                                  </span>
                                </SmartLink>
                              )
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              }

              const isCurrent = isHrefActive(item.href)
              return (
                <li key={item.label} style={{ listStyle: 'none' }}>
                  <SmartLink
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={onClose}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '11px 14px',
                      borderRadius: 8,
                      textDecoration: 'none',
                      fontSize: 15.5,
                      fontWeight: 600,
                      lineHeight: 1.35,
                      color: isCurrent ? '#966E1B' : green,
                      background: isCurrent ? sandMist : 'transparent',
                    }}
                  >
                    <span>{item.label}</span>
                    {isCurrent && <Check size={15} weight="bold" style={{ color: darkGold }} />}
                  </SmartLink>
                </li>
              )
            })}
            <li style={{ listStyle: 'none' }}>
              <SmartLink
                href={contactItem.href}
                aria-current={isHrefActive(contactItem.href) ? 'page' : undefined}
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '11px 14px',
                  borderRadius: 8,
                  textDecoration: 'none',
                  fontSize: 15.5,
                  fontWeight: 600,
                  lineHeight: 1.35,
                  color: isHrefActive(contactItem.href) ? '#966E1B' : green,
                  background: isHrefActive(contactItem.href) ? sandMist : 'transparent',
                }}
              >
                <span>{contactItem.label}</span>
                {isHrefActive(contactItem.href) && <Check size={15} weight="bold" style={{ color: darkGold }} />}
              </SmartLink>
            </li>
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}

const linkStyle: CSSProperties = {
  color: green,
  textDecoration: 'none',
  padding: '6px 11px',
  borderRadius: 4,
  transition: 'background-color 0.2s ease, color 0.2s ease',
}

export function MainNav({
  className,
  openMenu,
  onToggleMenu,
  currentPath = '/',
  navId = 'mainnav',
}: Pick<HeaderProps, 'openMenu' | 'onToggleMenu' | 'currentPath'> & { className: string; navId?: string }) {
  const { activePage } = usePageNavigation()
  const isHrefActive = (href: string) =>
    resolveInternalPage(href)?.page === activePage || (currentPath !== '/' && href.endsWith(currentPath))

  return (
    <nav
      id={navId}
      aria-label="Main"
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', gap: '0 4px', margin: '0 -10px', fontSize: 15.5, lineHeight: '24px', fontWeight: 600 }}
    >
      {navItems.map((item) => {
        if ('links' in item) {
          const hasActiveChild = item.links.some((link) => isHrefActive(link.href))
          const isOpen = openMenu === item.id
          const subClass = ['hsub', isOpen ? 'on' : '', hasActiveChild ? 'has-active' : ''].filter(Boolean).join(' ')
          return (
            <div key={item.id} className={subClass}>
              <button
                type="button"
                className="hsb"
                onClick={() => onToggleMenu(item.id)}
                aria-expanded={isOpen}
                aria-controls={item.id}
              >
                <span>{item.label}</span>
                <CaretDown
                  aria-hidden="true"
                  size={14}
                  weight="bold"
                  style={{
                    flex: 'none',
                    display: 'block',
                    transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    id={item.id}
                    className="hsp"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}
                  >
                    {item.links.map((link) => {
                      const isCurrentLink = isHrefActive(link.href)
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
                          <span style={{ flex: 1, minWidth: 0 }}>{link.label}</span>
                          <span className="hsp-arrow" aria-hidden="true">
                            <ArrowRight size={15} weight="bold" />
                          </span>
                        </SmartLink>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        }
        const isCurrent = isHrefActive(item.href)
        return (
          <SmartLink
            key={item.label}
            href={item.href}
            className={isCurrent ? 'hlink active' : 'hlink'}
            aria-current={isCurrent ? 'page' : undefined}
            style={linkStyle}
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
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontSize: compact ? 13.5 : 14.5,
          fontWeight: 600,
          lineHeight: '20px',
          padding: compact ? '6px 9px' : '6px 12px 6px 11px',
          borderRadius: 999,
          color: green,
          background: isOpen ? '#ECE6D6' : '#F4F0E4',
          border: isOpen ? '1px solid rgba(10,61,55,0.24)' : '1px solid transparent',
          transition: 'background-color 0.2s ease, border-color 0.2s ease',
        }}
      >
        <Globe aria-hidden="true" size={17} weight="duotone" style={{ color: darkGold, flex: 'none', display: 'block' }} />
        <span lang={active.code} data-no-translate="true" className={compact ? 'hlang-code' : undefined}>
          {compact ? active.short : active.name}
        </span>
        <CaretDown
          aria-hidden="true"
          size={13}
          weight="bold"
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
              border: '1px solid rgba(10,61,55,0.12)',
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
                        <Check size={15} weight="bold" />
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

export function ContactLink({ currentPath = '/', isScrolled = false }: { currentPath?: string; isScrolled?: boolean }) {
  const { activePage } = usePageNavigation()
  const isCurrent =
    resolveInternalPage(contactItem.href)?.page === activePage ||
    (currentPath !== '/' && contactItem.href.endsWith(currentPath))

  return (
    <SmartLink
      href={contactItem.href}
      className={isCurrent ? 'hlink active' : 'hlink'}
      aria-current={isCurrent ? 'page' : undefined}
      style={{
        ...linkStyle,
        fontSize: isScrolled ? 13.5 : 15.5,
        lineHeight: '24px',
        fontWeight: 600,
        whiteSpace: 'nowrap',
        padding: isScrolled ? '6px 8px' : '6px 11px',
      }}
    >
      {contactItem.label}
    </SmartLink>
  )
}

export function LoginLink({ isScrolled = false }: { isScrolled?: boolean }) {
  return (
    <a
      href={loginHref}
      className="hlogin fare-shimmer-btn"
      style={{
        flex: 'none',
        position: 'relative',
        overflow: 'hidden',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        color: '#FFFFFF',
        background: `linear-gradient(135deg, ${green} 0%, #12544C 100%)`,
        textDecoration: 'none',
        fontSize: 14.5,
        fontWeight: 600,
        lineHeight: '20px',
        padding: '7px 16px',
        borderRadius: isScrolled ? 999 : 4,
        whiteSpace: 'nowrap',
        transition: 'background-color 0.2s ease, transform 0.2s ease, border-radius 0.25s ease',
      }}
    >
      <SignIn aria-hidden="true" size={16} weight="bold" />
      <span>Log in</span>
    </a>
  )
}
