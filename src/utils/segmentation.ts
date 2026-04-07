import type { MousePoint, Segment, Config } from '../types'

export function segmentPoints(
  points: MousePoint[],
  config: Config['segmentation'],
): Segment[] {
  if (points.length === 0) return []

  const segments: Segment[] = []
  let current: MousePoint[] = []

  for (let i = 0; i < points.length; i++) {
    if (current.length > 0 && points[i].timeStamp - current[current.length - 1].timeStamp > config.gapThreshold) {
      segments.push({ points: [...current, points[i]] })
      current = [points[i]]
    } else {
      current.push(points[i])
    }
  }

  if (current.length > 0) {
    segments.push({ points: current })
  }

  return segments
}
