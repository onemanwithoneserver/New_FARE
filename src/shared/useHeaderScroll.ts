import { useEffect, useRef, useState, type RefObject } from 'react'
import { findScrollContainer } from './gsapPolish'
import { usePageNavigation } from './navigation'

export interface HeaderScrollState {
  isScrolled: boolean
  isHidden: boolean
}

export function useHeaderScroll(
  headerWrapperRef: RefObject<HTMLDivElement | null>,
  keepVisible: boolean,
): HeaderScrollState {
  const { activePage } = usePageNavigation()
  const [scrollState, setScrollState] = useState<HeaderScrollState>({
    isScrolled: false,
    isHidden: false,
  })
  const lastYRef = useRef(0)
  const upAccumRef = useRef(0)
  const downAccumRef = useRef(0)
  const keepRef = useRef(keepVisible)

  useEffect(() => {
    keepRef.current = keepVisible
  }, [keepVisible])

  useEffect(() => {
    lastYRef.current = 0
    upAccumRef.current = 0
    downAccumRef.current = 0
    const raf = requestAnimationFrame(() =>
      setScrollState({ isScrolled: false, isHidden: false }),
    )
    return () => cancelAnimationFrame(raf)
  }, [activePage])

  useEffect(() => {
    const wrapperEl = headerWrapperRef.current
    if (!wrapperEl) return
    const scroller = findScrollContainer(wrapperEl)
    const target: EventTarget = scroller ?? window

    const getScrollTop = () => (scroller ? scroller.scrollTop : window.scrollY)
    lastYRef.current = getScrollTop()

    const getHeroEl = () => {
      const sibling = wrapperEl.nextElementSibling as HTMLElement | null
      if (!sibling) return null
      if (sibling.tagName === 'MAIN') {
        return (sibling.firstElementChild as HTMLElement | null) ?? sibling
      }
      return sibling
    }

    const onScroll = () => {
      const currentTop = getScrollTop()
      const delta = currentTop - lastYRef.current
      lastYRef.current = currentTop

      const nextScrolled = currentTop > 14

      if (!nextScrolled) {
        upAccumRef.current = 0
        downAccumRef.current = 0
        setScrollState((prev) =>
          prev.isScrolled || prev.isHidden ? { isScrolled: false, isHidden: false } : prev,
        )
        return
      }

      const viewportTop = scroller ? scroller.getBoundingClientRect().top : 0
      const heroEl = getHeroEl()
      const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom - viewportTop : 560

      if (heroBottom > 60 || keepRef.current) {
        upAccumRef.current = 0
        downAccumRef.current = 0
        setScrollState((prev) =>
          prev.isScrolled && !prev.isHidden ? prev : { isScrolled: true, isHidden: false },
        )
        return
      }

      if (delta < 0) {
        upAccumRef.current += -delta
        downAccumRef.current = 0
        if (upAccumRef.current >= 4) {
          setScrollState((prev) =>
            prev.isScrolled && !prev.isHidden ? prev : { isScrolled: true, isHidden: false },
          )
        }
      } else if (delta > 0) {
        downAccumRef.current += delta
        upAccumRef.current = 0
        if (downAccumRef.current >= 4) {
          setScrollState((prev) =>
            prev.isScrolled && prev.isHidden ? prev : { isScrolled: true, isHidden: true },
          )
        }
      }
    }

    target.addEventListener('scroll', onScroll, { passive: true })
    return () => target.removeEventListener('scroll', onScroll)
  }, [headerWrapperRef, activePage])

  return scrollState
}
