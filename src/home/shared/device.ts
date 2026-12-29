import { createContext, createElement, useContext, useLayoutEffect, useState, type ComponentType, type RefObject } from 'react'

export type Device = 'desktop' | 'tablet' | 'mobile'

export const DeviceContext = createContext<Device>('desktop')

export const deviceFor = (width: number): Device => (width <= 760 ? 'mobile' : width <= 1060 ? 'tablet' : 'desktop')

/** Follows the page container, not the window, so the toolbar's mobile preview works too. */
export function useContainerDevice(ref: RefObject<HTMLElement | null>): Device {
  const [device, setDevice] = useState<Device>('desktop')

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    // offsetWidth ignores the preview frame's scale transform.
    const update = () => setDevice(deviceFor(el.offsetWidth))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return device
}

export function useVariant<P extends object>(variants: Record<Device, ComponentType<P>>, props?: P) {
  return createElement(variants[useContext(DeviceContext)], props)
}
