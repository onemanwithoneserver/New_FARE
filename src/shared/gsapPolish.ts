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
      const animateWhenVisible = (
        targets: NodeListOf<Element>,
        staggerStep = 0.05,
        kind: 'card' | 'step' | 'hero' | 'heading' | 'row' = 'card',
      ) => {
        if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return
        targets.forEach((node, idx) => {
          const target = node as HTMLElement
          let wasIntersecting = false
          const obs = new IntersectionObserver(
            (entries) => {
              const entry = entries[entries.length - 1]
              if (!entry) return
              if (entry.isIntersecting && !wasIntersecting) {
                wasIntersecting = true
                gsap.killTweensOf(target)
                if (kind === 'step') {
                  gsap.fromTo(
                    target,
                    { y: 18, scaleY: 0.86, opacity: 0.12, transformOrigin: 'bottom center' },
                    {
                      y: 0,
                      scaleY: 1,
                      opacity: 1,
                      duration: 0.56,
                      delay: (idx % 5) * staggerStep,
                      ease: 'power3.out',
                      clearProps: 'transform,opacity,transformOrigin',
                    },
                  )
                } else if (kind === 'hero') {
                  gsap.fromTo(
                    target,
                    { y: 20, opacity: 0.14 },
                    {
                      y: 0,
                      opacity: 1,
                      duration: 0.6,
                      delay: 0.04,
                      ease: 'power3.out',
                      clearProps: 'transform,opacity',
                    },
                  )
                } else if (kind === 'heading') {
                  gsap.fromTo(
                    target,
                    { y: 14, opacity: 0.08, filter: 'blur(2px)' },
                    {
                      y: 0,
                      opacity: 1,
                      filter: 'blur(0px)',
                      duration: 0.54,
                      delay: (idx % 2) * 0.05,
                      ease: 'power3.out',
                      clearProps: 'transform,opacity,filter',
                    },
                  )
                } else if (kind === 'row') {
                  gsap.fromTo(
                    target,
                    { x: -10, opacity: 0.1 },
                    {
                      x: 0,
                      opacity: 1,
                      duration: 0.44,
                      delay: (idx % 6) * staggerStep,
                      ease: 'power2.out',
                      clearProps: 'transform,opacity',
                    },
                  )
                } else {
                  gsap.fromTo(
                    target,
                    { y: 18, opacity: 0.1, scale: 0.986, filter: 'blur(1.5px)' },
                    {
                      y: 0,
                      opacity: 1,
                      scale: 1,
                      filter: 'blur(0px)',
                      duration: 0.52,
                      delay: (idx % 4) * staggerStep,
                      ease: 'power3.out',
                      clearProps: 'transform,opacity,filter',
                    },
                  )
                }
              } else if (!entry.isIntersecting) {
                wasIntersecting = false
              }
            },
            { root: scroller, threshold: 0.02 },
          )
          obs.observe(target)
          observers.push(obs)
        })
      }

      animateWhenVisible(el.querySelectorAll('.hcf, .sub-zhf, .zhf, .tds, .zh .zhi, .zh .zh-visual, .hcp .hci, .herotx'), 0.04, 'hero')
      animateWhenVisible(el.querySelectorAll('section:not(.zh) h2'), 0.05, 'heading')
      animateWhenVisible(el.querySelectorAll('.zst, .st, .lv3, .cst > li, .emp-fs'), 0.055, 'step')
      animateWhenVisible(el.querySelectorAll('.zrv-row, .goal-row, .inng > li, .par > p'), 0.045, 'row')
      animateWhenVisible(
        el.querySelectorAll(
          '.zfl > li, .fare-card, .zpl, .cct, .mod, .a3, .wbc, .fc, .cg3 > li, .twk > li, .pbk > li, .jrw, .zg, .lkw, .pst, .cof, .pcp, .pwr, .zau > li, .z3l > div, .tdg > li, .dirg figure',
        ),
        0.048,
        'card',
      )
    }, el)

    return () => {
      observers.forEach((obs) => obs.disconnect())
      ctx.revert()
    }
  }, [containerRef])
}
