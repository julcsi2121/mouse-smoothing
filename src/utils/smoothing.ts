import type { MousePoint, Segment } from '../types'

export function applyEMA(segment: Segment, alpha: number): Segment {
  const { points } = segment
  if (points.length < 2) return { points: [...points] }

  const forward: MousePoint[] = [points[0]]
  for (let i = 1; i < points.length; i++) {
    forward.push({
      x: alpha * points[i].x + (1 - alpha) * forward[i - 1].x,
      y: alpha * points[i].y + (1 - alpha) * forward[i - 1].y,
      timeStamp: points[i].timeStamp,
      })
  }

  const last = points.length - 1
  const backward: MousePoint[] = new Array(points.length)
  backward[last] = { ...points[last] }
  for (let i = last - 1; i >= 0; i--) {
    backward[i] = {
      x: alpha * points[i].x + (1 - alpha) * backward[i + 1].x,
      y: alpha * points[i].y + (1 - alpha) * backward[i + 1].y,
      timeStamp: points[i].timeStamp,
    }
  }

  const smoothed: MousePoint[] = points.map((_, i) => ({
    x: (forward[i].x + backward[i].x) / 2,
    y: (forward[i].y + backward[i].y) / 2,
    timeStamp: points[i].timeStamp,
  }))

  smoothed[0] = { ...points[0] }
  smoothed[last] = { ...points[last] }

  return { points: smoothed }
}
