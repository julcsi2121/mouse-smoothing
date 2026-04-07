import type { MousePoint } from '../types'

export function segmentPoints(
  points: MousePoint[],
  gapThreshold: number,
): MousePoint[][] {
  if (points.length === 0) return []

  const segments: MousePoint[][] = []
<<<<<<< HEAD
  let current: MousePoint[] = []

  for (let i = 0; i < points.length; i++) {
    if (current.length > 0 && points[i].timeStamp - current[current.length - 1].timeStamp > gapThreshold) {
      segments.push([...current, points[i]])
      current = [points[i]]
=======
  let currentSegment: MousePoint[] = []

  for (let i = 0; i < points.length; i++) {
    if (currentSegment.length > 0 && points[i].timeStamp - currentSegment[currentSegment.length - 1].timeStamp > gapThreshold) {
      segments.push([...currentSegment, points[i]])
      currentSegment = [points[i]]
>>>>>>> claude/wonderful-morse
    } else {
      currentSegment.push(points[i])
    }
  }

<<<<<<< HEAD
  if (current.length > 0) {
    segments.push(current)
=======
  if (currentSegment.length > 0) {
    segments.push(currentSegment)
>>>>>>> claude/wonderful-morse
  }

  return segments
}
