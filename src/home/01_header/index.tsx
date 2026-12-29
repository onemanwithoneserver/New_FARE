import { useEffect, useState } from 'react'
import { useVariant } from '../shared/device'
import type { HeaderProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [navOpen, setNavOpen] = useState(false)
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target instanceof Element && e.target.closest('.hsub'))) setOpenMenu(null)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  return useVariant<HeaderProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    {
      openMenu,
      onToggleMenu: (id) => setOpenMenu((current) => (current === id ? null : id)),
      navOpen,
      onToggleNav: () => setNavOpen((open) => !open),
      language,
      onLanguage: setLanguage,
    },
  )
}
