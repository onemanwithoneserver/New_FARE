import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useVariant } from '../../../../shared/device'
import { EASE } from '../../../../shared/theme'
import type { LanguageCode } from '../../../../shared/translations'
import { useHeaderScroll } from '../../../../shared/useHeaderScroll'
import { useLanguage } from '../../../../shared/useI18n'
import type { HeaderProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function Header({ currentPath = '/' }: { currentPath?: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const { language, setLanguage } = useLanguage()
  const headerWrapperRef = useRef<HTMLDivElement>(null)
  const { isScrolled, isHidden } = useHeaderScroll(headerWrapperRef, Boolean(openMenu))

  useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null
      if (openMenu && !target?.closest('.hsub') && !target?.closest('.hlang') && !target?.closest('.hmob')) {
        setOpenMenu(null)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  const content = useVariant<HeaderProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    {
      openMenu,
      onToggleMenu: (id) => setOpenMenu((current) => (current === id ? null : id)),
      language,
      onLanguage: (code) => {
        setLanguage(code as LanguageCode)
        setOpenMenu(null)
      },
      currentPath,
      isScrolled,
    },
  )

  return (
    <div
      ref={headerWrapperRef}
      onClickCapture={(e) => {
        if (openMenu && (e.target as Element).closest('a')) {
          setOpenMenu(null)
        }
      }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 95,
        padding: isScrolled ? '6px clamp(12px, 3.4cqw, 48px) 0' : '4px clamp(12px, 3.4cqw, 48px)',
        pointerEvents: isHidden ? 'none' : 'auto',
      }}
    >
      <motion.div
        initial={false}
        animate={{
          y: isHidden ? '-125%' : '0%',
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.28, ease: EASE }}
      >
        {content}
      </motion.div>
    </div>
  )
}
