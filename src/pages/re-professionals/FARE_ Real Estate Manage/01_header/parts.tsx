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
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { FareLogoMark } from '../../../../components/FareLogoMark'
import { resolveInternalPage, usePageNavigation } from '../../../../shared/navigation'
import { EASE } from '../../../../shared/theme'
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
      className={`${headerClass} w-full my-0 mx-auto box-border rounded-full [transition:background-color_0.25s_ease,border-color_0.25s_ease,box-shadow_0.25s_ease,padding_0.25s_ease,max-width_0.28s_ease] ${(isScrolled) ? "bg-[rgba(255,255,255,0.97)] [backdrop-filter:blur(18px)] [-webkit-backdrop-filter:blur(18px)] [border:1px_solid_rgba(10,61,55,0.14)] shadow-[0_8px_22px_-12px_rgba(6,38,34,0.2)]" : "bg-transparent [backdrop-filter:none] [-webkit-backdrop-filter:none] [border:1px_solid_transparent] shadow-none"} ${isScrolled ? (compact ? "max-w-[500px] py-[4px] px-[10px]" : "max-w-[800px] pt-[5px] pr-[12px] pb-[5px] pl-[16px]") : compact ? "max-w-[1296px] py-[3px] px-[4px]" : "max-w-[1296px] p-[4px]"}`}
    >
      <div className="hd-inner">
        <motion.div
          layout
          transition={{ duration: 0.34, ease: EASE }}
          className="hd-logo-slot"
        >
          <SmartLink
            href="/"
            className="hlogo-link inline-flex items-center justify-center rounded-full bg-transparent p-0 [transition:opacity_0.2s_ease,transform_0.22s_ease]"
          >
            <motion.div
              animate={{ scale: isScrolled ? (compact ? 0.92 : 0.9) : 1 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="inline-flex"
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
      className={`hmenu-btn hmob inline-flex items-center justify-center w-[34px] h-[34px] rounded-full cursor-pointer flex-none ${(isOpen) ? "[border:1px_solid_rgba(10,61,55,0.22)]" : "[border:1px_solid_rgba(10,61,55,0.1)]"} ${(isOpen) ? "bg-[#0A3D37]" : "bg-[#F4F0E5]"} ${(isOpen) ? "text-[#FFFFFF]" : "text-[#0A3D37]"}`}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="mob-nav-drawer"
      onClick={() => onToggleMenu('mob')}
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
          className="hmob hmob-panel absolute left-0 right-0 top-[calc(100%_+_10px)] z-[9999] bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.12)] [border-top:2.5px_solid_#C4962B] shadow-[0_18px_40px_-18px_rgba(6,38,34,0.24)] p-[8px] box-border"
          initial={{ opacity: 0, y: -8, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.985 }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          <ul className="m-0 p-0 list-none grid gap-[4px]">
            {navItems.map((item) => {
              if ('links' in item) {
                const isGroupOpen = expandedGroup === item.id
                const hasActiveChild = item.links.some((link) => isHrefActive(link.href))
                return (
                  <li key={item.id} className="list-none">
                    <button
                      type="button"
                      aria-expanded={isGroupOpen}
                      onClick={() => setExpandedGroup((curr) => (curr === item.id ? null : item.id))}
                      className={`w-full box-border border-0 rounded-[8px] py-[9px] px-[12px] [font-family:inherit] text-[15px] font-semibold leading-[1.35] flex items-center justify-between gap-[10px] cursor-pointer text-left ${(hasActiveChild || isGroupOpen) ? "bg-[#F4F0E5]" : "bg-transparent"} ${(hasActiveChild || isGroupOpen) ? "text-[#966E1B]" : "text-[#0A3D37]"}`}
                    >
                      <span>{item.label}</span>
                      <CaretDown
                        aria-hidden="true"
                        size={15}
                        weight="bold"
                        className={`[transition:transform_0.2s_cubic-bezier(0.22,1,0.36,1)] text-[#966E1B] ${(isGroupOpen) ? "[transform:rotate(180deg)]" : "[transform:rotate(0deg)]"}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isGroupOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-[4px] pr-0 pb-[4px] pl-[4px] grid grid-cols-[minmax(0,1fr)] gap-[4px]">
                            {item.links.map((link) => {
                              const isCurrentLink = isHrefActive(link.href)
                              return (
                                <SmartLink
                                  key={link.href}
                                  href={link.href}
                                  aria-current={isCurrentLink ? 'page' : undefined}
                                  className={`hsp-item${isCurrentLink ? ' bg-[#E6C258] text-[#0A3D37]' : ''}`}
                                  onClick={onClose}
                                >
                                  <span className="hsp-icon" aria-hidden="true">
                                    {dropdownIcons[link.label]}
                                  </span>
                                  <span className="flex-1 min-w-0">{link.label}</span>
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
                <li key={item.label} className="list-none">
                  <SmartLink
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={onClose}
                    className={`flex items-center justify-between py-[11px] px-[14px] rounded-[8px] no-underline text-[15.5px] font-semibold leading-[1.35] ${(isCurrent) ? "text-[#966E1B]" : "text-[#0A3D37]"} ${(isCurrent) ? "bg-[#F4F0E5]" : "bg-transparent"}`}
                  >
                    <span>{item.label}</span>
                    {isCurrent && <Check size={15} weight="bold" className="text-[#966E1B]" />}
                  </SmartLink>
                </li>
              )
            })}
            <li className="list-none">
              <SmartLink
                href={contactItem.href}
                aria-current={isHrefActive(contactItem.href) ? 'page' : undefined}
                onClick={onClose}
                className={`flex items-center justify-between py-[11px] px-[14px] rounded-[8px] no-underline text-[15.5px] font-semibold leading-[1.35] ${(isHrefActive(contactItem.href)) ? "text-[#966E1B]" : "text-[#0A3D37]"} ${(isHrefActive(contactItem.href)) ? "bg-[#F4F0E5]" : "bg-transparent"}`}
              >
                <span>{contactItem.label}</span>
                {isHrefActive(contactItem.href) && <Check size={15} weight="bold" className="text-[#966E1B]" />}
              </SmartLink>
            </li>
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  )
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
      className={`${className} flex flex-wrap gap-y-[0] gap-x-[4px] my-0 mx-[-10px] text-[15.5px] leading-[24px] font-semibold`}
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
                  className={`flex-none block [transition:transform_0.22s_cubic-bezier(0.22,1,0.36,1)] ${(isOpen) ? "[transform:rotate(180deg)]" : "[transform:rotate(0deg)]"}`}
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
                          className={`hsp-item${isCurrentLink ? ' bg-[#E6C258] text-[#0A3D37]' : ''}`}
                        >
                          <span className="hsp-icon" aria-hidden="true">
                            {dropdownIcons[link.label]}
                          </span>
                          <span className="flex-1 min-w-0">{link.label}</span>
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
            className={`${isCurrent ? 'hlink active' : 'hlink'} text-[#0A3D37] no-underline py-[6px] px-[11px] rounded-[4px] [transition:background-color_0.2s_ease,color_0.2s_ease]`}
            aria-current={isCurrent ? 'page' : undefined}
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
    <div className="hlang relative flex-none">
      <button
        ref={triggerRef}
        type="button"
        className={`${isOpen ? 'hlang-btn open' : 'hlang-btn'} inline-flex items-center box-border cursor-pointer [font-family:inherit] font-semibold leading-[20px] rounded-full text-[#0A3D37] [transition:background-color_0.2s_ease,border-color_0.2s_ease] ${(compact) ? "gap-[6px]" : "gap-[8px]"} ${(compact) ? "text-[13.5px]" : "text-[14.5px]"} ${(compact) ? "py-[6px] px-[9px]" : "pt-[6px] pr-[12px] pb-[6px] pl-[11px]"} ${(isOpen) ? "bg-[#ECE6D6]" : "bg-[#F4F0E4]"} ${(isOpen) ? "[border:1px_solid_rgba(10,61,55,0.24)]" : "[border:1px_solid_transparent]"}`}
        aria-label="Language"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => onToggleMenu('lang')}
        onKeyDown={onTriggerKeyDown}
      >
        <Globe aria-hidden="true" size={17} weight="duotone" className="text-[#966E1B] flex-none block" />
        <span lang={active.code} data-no-translate="true" className={compact ? 'hlang-code' : undefined}>
          {compact ? active.short : active.name}
        </span>
        <CaretDown
          aria-hidden="true"
          size={13}
          weight="bold"
          className={`flex-none block opacity-[0.78] [transition:transform_0.22s_cubic-bezier(0.22,1,0.36,1)] ${(isOpen) ? "[transform:rotate(180deg)]" : "[transform:rotate(0deg)]"}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id={menuId}
            role="listbox"
            aria-label="Language"
            data-no-translate="true"
            className="hlang-menu absolute right-0 top-[calc(100%_+_10px)] z-[9999] m-0 p-[6px] min-w-[164px] list-none bg-[#FFFFFF] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.12)] box-border"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE }}
          >
            {languages.map(({ code, name }, index) => {
              const selected = language === code
              return (
                <li key={code} role="presentation" className="list-none">
                  <button
                    ref={(el) => {
                      itemRefs.current[index] = el
                    }}
                    type="button"
                    role="option"
                    lang={code}
                    aria-selected={selected}
                    className={`${selected ? 'hlang-opt selected' : 'hlang-opt'} w-full box-border border-0 cursor-pointer [font-family:inherit] text-[15px] leading-[22px] font-semibold py-[9px] px-[12px] rounded-[4px] flex items-center justify-between gap-[12px] text-left text-[#0A3D37] [transition:background-color_0.16s_ease,color_0.16s_ease] ${(selected) ? "bg-[#EDF4F1]" : "bg-transparent"}`}
                    onClick={() => {
                      onLanguage(code)
                      triggerRef.current?.focus()
                    }}
                    onKeyDown={(e) => onItemKeyDown(e, index)}
                  >
                    <span>{name}</span>
                    {selected && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.16, ease: EASE }}
                        className="inline-flex items-center text-[#966E1B]"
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
      className={`${isCurrent ? 'hlink active' : 'hlink'} text-[#0A3D37] no-underline rounded-[4px] [transition:background-color_0.2s_ease,color_0.2s_ease] leading-[24px] font-semibold whitespace-nowrap ${(isScrolled) ? "py-[6px] px-[8px]" : "py-[6px] px-[11px]"} ${(isScrolled) ? "text-[13.5px]" : "text-[15.5px]"}`}
      aria-current={isCurrent ? 'page' : undefined}
    >
      {contactItem.label}
    </SmartLink>
  )
}

export function LoginLink({ isScrolled = false }: { isScrolled?: boolean }) {
  return (
    <a
      href={loginHref}
      className={`hlogin fare-shimmer-btn flex-none relative overflow-hidden inline-flex items-center justify-center gap-[7px] text-[#FFFFFF] [background:linear-gradient(135deg,#0A3D37_0%,#12544C_100%)] no-underline text-[14.5px] font-semibold leading-[20px] py-[7px] px-[16px] whitespace-nowrap [transition:background-color_0.2s_ease,transform_0.2s_ease,border-radius_0.25s_ease] ${(isScrolled) ? "rounded-full" : "rounded-[4px]"}`}
    >
      <SignIn aria-hidden="true" size={16} weight="bold" />
      <span>Log in</span>
    </a>
  )
}
