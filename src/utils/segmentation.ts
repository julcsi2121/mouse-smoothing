import type { MousePoint } from '../types'

export function segmentPoints(
  points: readonly MousePoint[],
  gapThreshold: number,
): readonly MousePoint[][] {
  if (points.length === 0) return []

  const segments: MousePoint[][] = []
  let currentSegment: MousePoint[] = []

  for (let i = 0; i < points.length; i++) {
    if (currentSegment.length > 0 && points[i].timeStamp - currentSegment[currentSegment.length - 1].timeStamp > gapThreshold) {
      segments.push([...currentSegment, points[i]])
      currentSegment = [points[i]]
    } else {
      currentSegment.push(points[i])
    }
  }

  if (currentSegment.length > 0) {
    segments.push(currentSegment)
  }

  return segments
}
