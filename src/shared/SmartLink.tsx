import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { resolveInternalPage, scrollToHash, usePageNavigation } from './navigation'

export function SmartLink({ href = '#', onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { activePage, onNavigate } = usePageNavigation()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || props.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return

    if (href.startsWith('#')) {
      e.preventDefault()
      scrollToHash(href)
      return
    }

    const resolved = resolveInternalPage(href)
    if (resolved && onNavigate) {
      e.preventDefault()
      if (resolved.page === activePage && resolved.hash) {
        scrollToHash(resolved.hash)
      } else {
        onNavigate(resolved.page, resolved.hash)
      }
    }
  }

  return <a href={href} onClick={handleClick} {...props} />
}
