import type { MousePoint, Segment } from '../types'

export function applyEMA(segment: Segment, alpha: number): Segment {
  const { points } = segment
  if (points.length === 0) return { points: [] }

  const smoothed: MousePoint[] = [{ ...points[0] }]

  for (let i = 1; i < points.length; i++) {
    smoothed.push({
      x: alpha * points[i].x + (1 - alpha) * smoothed[i - 1].x,
      y: alpha * points[i].y + (1 - alpha) * smoothed[i - 1].y,
      t: points[i].t,
    })
  }

  return { points: smoothed }
}
