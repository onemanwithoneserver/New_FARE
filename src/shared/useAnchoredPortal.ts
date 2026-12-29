import { useLayoutEffect, type RefObject } from 'react'
import { findScrollContainer } from './gsapPolish'

export interface AnchoredPortalOptions {
  open: boolean
  anchorRef: RefObject<HTMLElement | null>
  posRef: RefObject<HTMLElement | null>
  clipRef?: RefObject<HTMLElement | null>
  minWidth?: number
  maxWidth?: number
  align?: 'left' | 'right'
  gapY?: number
  estHeight: number
  clipToScroller?: boolean
  layoutKey?: string | number
}

export function useAnchoredPortal({
  open,
  anchorRef,
  posRef,
  clipRef,
  minWidth = 0,
  maxWidth,
  align = 'left',
  gapY = 8,
  estHeight,
  clipToScroller = false,
  layoutKey,
}: AnchoredPortalOptions) {
  useLayoutEffect(() => {
    if (!open) return

    const anchorEl = anchorRef.current
    const scroller = findScrollContainer(anchorEl)

    const syncPosition = () => {
      const triggerEl = anchorRef.current
      const boxEl = posRef.current
      if (!triggerEl || !boxEl) return

      const rect = triggerEl.getBoundingClientRect()
      const vw = window.innerWidth
      const vh = window.innerHeight
      const scrollerRect = clipToScroller && scroller ? scroller.getBoundingClientRect() : null

      const boundLeft = scrollerRect ? Math.max(0, scrollerRect.left) : 0
      const boundRight = scrollerRect ? Math.min(vw, scrollerRect.right) : vw
      const boundTop = scrollerRect ? Math.max(0, scrollerRect.top) : 0
      const boundBottom = scrollerRect ? Math.min(vh, scrollerRect.bottom) : vh

      const availWidth = Math.max(120, boundRight - boundLeft - 24)
      const desiredWidth = Math.max(rect.width, minWidth)
      const cappedWidth = maxWidth ? Math.min(desiredWidth, maxWidth) : desiredWidth
      const menuWidth = Math.min(cappedWidth, availWidth)

      const rawLeft = align === 'right' ? rect.right - menuWidth : rect.left
      const leftPos = Math.max(
        boundLeft + 12,
        Math.min(rawLeft, boundRight - menuWidth - 12),
      )

      const measuredHeight = boxEl.offsetHeight > 0 ? boxEl.offsetHeight : estHeight
      const spaceBelow = boundBottom - rect.bottom - 12
      const spaceAbove = rect.top - boundTop - 12
      const shouldOpenUp = spaceBelow < measuredHeight && spaceAbove > spaceBelow

      boxEl.style.width = `${menuWidth}px`
      boxEl.style.left = `${leftPos}px`

      if (shouldOpenUp) {
        boxEl.style.top = 'auto'
        boxEl.style.bottom = `${vh - rect.top + gapY}px`
      } else {
        boxEl.style.top = `${rect.bottom + gapY}px`
        boxEl.style.bottom = 'auto'
      }

      if (clipRef?.current) {
        if (scrollerRect) {
          const topInset = Math.max(0, scrollerRect.top)
          const rightInset = Math.max(0, vw - scrollerRect.right)
          const bottomInset = Math.max(0, vh - scrollerRect.bottom)
          const leftInset = Math.max(0, scrollerRect.left)
          clipRef.current.style.clipPath = `inset(${topInset}px ${rightInset}px ${bottomInset}px ${leftInset}px)`
        } else {
          clipRef.current.style.clipPath = 'none'
        }
      }
    }

    syncPosition()

    const rafId = requestAnimationFrame(syncPosition)
    window.addEventListener('scroll', syncPosition, { capture: true, passive: true })
    window.addEventListener('resize', syncPosition)

    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncPosition) : null
    if (observer) {
      if (anchorRef.current) observer.observe(anchorRef.current)
      if (posRef.current) observer.observe(posRef.current)
      if (scroller) observer.observe(scroller)
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', syncPosition, { capture: true })
      window.removeEventListener('resize', syncPosition)
      observer?.disconnect()
    }
  }, [open, anchorRef, posRef, clipRef, minWidth, maxWidth, align, gapY, estHeight, clipToScroller, layoutKey])
}
