import type { MousePoint, Segment, Config } from '../types'

export function segmentPoints(
  points: MousePoint[],
  config: Config['segmentation'],
): Segment[] {
  if (points.length === 0) return []

  const segments: Segment[] = []
  let current: MousePoint[] = [points[0]]

  for (let i = 1; i < points.length; i++) {
    const gap = points[i].t - points[i - 1].t
    if (gap > config.gapThreshold) {
      if (current.length >= config.minSegmentLength) {
        segments.push({ points: current })
      }
      current = [points[i]]
    } else {
      current.push(points[i])
    }
  }

  if (current.length >= config.minSegmentLength) {
    segments.push({ points: current })
  }

  return segments
}
