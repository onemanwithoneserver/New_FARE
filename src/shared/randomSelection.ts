export function shuffleIndices(indices: number[]): number[] {
  const arr = [...indices]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

export function pickRandomSubset(total: number, maxRatio = 0.5, candidateIndices?: number[]): number[] {
  const pool = candidateIndices ? [...candidateIndices] : Array.from({ length: total }, (_, i) => i)
  if (pool.length === 0) return []
  const maxCount = Math.max(1, Math.floor(pool.length * maxRatio))
  const targetCount = 1 + Math.floor(Math.random() * maxCount)
  return shuffleIndices(pool).slice(0, targetCount)
}

export function pickConnectedTreeSubset(): number[] {
  const clusters = shuffleIndices([0, 1, 2]).map((c) => {
    if (c === 0) return { lead: 1, children: shuffleIndices([2, 3, 4]) }
    if (c === 1) return { lead: 5, children: shuffleIndices([6, 7, 8]) }
    return { lead: 9, children: shuffleIndices([10, 11, 12]) }
  })

  const maxCount = 6
  const targetCount = 1 + Math.floor(Math.random() * maxCount)
  const chosen: number[] = []

  for (const cluster of clusters) {
    if (chosen.length >= targetCount) break
    chosen.push(cluster.lead)
    if (chosen.length >= targetCount) break
    const room = targetCount - chosen.length
    const maxHere = Math.min(room, cluster.children.length)
    const takeChildren = clusters.indexOf(cluster) === clusters.length - 1 ? maxHere : Math.floor(Math.random() * (maxHere + 1))
    for (let i = 0; i < takeChildren; i++) {
      if (chosen.length >= targetCount) break
      chosen.push(cluster.children[i])
    }
  }

  for (const cluster of clusters) {
    if (chosen.length >= targetCount) break
    for (const child of cluster.children) {
      if (chosen.length >= targetCount) break
      if (!chosen.includes(child)) chosen.push(child)
    }
  }

  return chosen.slice(0, targetCount)
}
