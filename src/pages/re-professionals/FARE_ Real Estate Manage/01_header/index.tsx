import { useEffect, useState } from 'react'
import { useVariant } from '../../../../shared/device'
import type { HeaderProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function Header({ currentPath = '/' }: { currentPath?: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [navOpen, setNavOpen] = useState(false)
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    if (!openMenu && !navOpen) return
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null
      if (openMenu && !target?.closest('.hsub') && !target?.closest('.hlang')) {
        setOpenMenu(null)
      }
      if (navOpen && !target?.closest('.hd')) {
        setNavOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setNavOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu, navOpen])

  return useVariant<HeaderProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    {
      openMenu,
      onToggleMenu: (id) => setOpenMenu((current) => (current === id ? null : id)),
      navOpen,
      onToggleNav: () => {
        setOpenMenu(null)
        setNavOpen((open) => !open)
      },
      language,
      onLanguage: (code) => {
        setLanguage(code)
        setOpenMenu(null)
      },
      currentPath,
    },
  )
}
