import type { MousePoint } from '../types'

export function segmentPoints(
  points: MousePoint[],
  gapThreshold: number,
): MousePoint[][] {
  if (points.length === 0) return []

  const segments: MousePoint[][] = []
  let current: MousePoint[] = []

  for (let i = 0; i < points.length; i++) {
    if (current.length > 0 && points[i].timeStamp - current[current.length - 1].timeStamp > gapThreshold) {
      segments.push([...current, points[i]])
      current = [points[i]]
    } else {
      current.push(points[i])
    }
  }

  if (current.length > 0) {
    segments.push(current)
  }

  return segments
}
