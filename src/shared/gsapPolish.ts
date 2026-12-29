import gsap from 'gsap'
import { useEffect, type RefObject } from 'react'

export function findScrollContainer(el: HTMLElement | null): HTMLElement | null {
  let curr = el?.parentElement ?? null
  while (curr && curr !== document.body) {
    const overflowY = window.getComputedStyle(curr).overflowY
    if (overflowY === 'auto' || overflowY === 'scroll') return curr
    curr = curr.parentElement
  }
  return null
}

export function useGsapPagePolish(containerRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = containerRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const scroller = findScrollContainer(el)
    const observers: IntersectionObserver[] = []

    const ctx = gsap.context(() => {
      const heroFloats = el.querySelectorAll('.hcf, .sub-zhf')
      if (heroFloats.length > 0) {
        gsap.fromTo(
          heroFloats,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.56, delay: 0.08, ease: 'power3.out', clearProps: 'all' },
        )
      }

      const animateWhenVisible = (targets: NodeListOf<Element>, staggerStep = 0.055) => {
        if (targets.length === 0) return
        if (typeof IntersectionObserver === 'undefined') return
        targets.forEach((node, idx) => {
          const target = node as HTMLElement
          const obs = new IntersectionObserver(
            (entries) => {
              const entry = entries[entries.length - 1]
              if (!entry) return
              if (entry.isIntersecting) {
                gsap.killTweensOf(target)
                gsap.fromTo(
                  target,
                  { y: 18, opacity: 0 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    delay: (idx % 4) * staggerStep,
                    ease: 'power3.out',
                    clearProps: 'all',
                  },
                )
              } else if (entry.intersectionRatio === 0) {
                gsap.killTweensOf(target)
                gsap.set(target, { y: 18, opacity: 0 })
              }
            },
            { root: scroller, threshold: [0, 0.05], rootMargin: '0px 0px -16px 0px' },
          )
          obs.observe(target)
          observers.push(obs)
        })
      }

      animateWhenVisible(el.querySelectorAll('.zfl > li, .zst, .st, .lv3, .cst > li, .fare-card'))
    }, el)

    return () => {
      observers.forEach((obs) => obs.disconnect())
      ctx.revert()
    }
  }, [containerRef])
}
