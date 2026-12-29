import { useEffect, useState } from 'react'

export function useFilterSkeleton(filterKey: string, delayMs = 170): boolean {
  const [settledKey, setSettledKey] = useState(filterKey)

  useEffect(() => {
    if (settledKey === filterKey) return
    const reduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => {
      setSettledKey(filterKey)
    }, reduced ? 0 : delayMs)
    return () => window.clearTimeout(timer)
  }, [filterKey, settledKey, delayMs])

  return settledKey !== filterKey
}
