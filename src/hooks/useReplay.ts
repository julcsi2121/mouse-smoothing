import { useEffect, useEffectEvent, useRef, useState, useCallback, useMemo } from 'react'
import type { MousePoint, Recording } from '../types'

export type ReplayStatus = 'idle' | 'playing' | 'finished'

const ORIGINAL_COLOR = 'rgba(59, 130, 246, 0.8)'  // blue-500
const SMOOTHED_COLOR = 'rgba(249, 115, 22, 0.9)'   // orange-500

function drawSegmentUpToTime(
  ctx: CanvasRenderingContext2D,
  points: readonly MousePoint[],
  elapsed: number,
  color: string,
) {
  const visibleCount = points.findIndex((p) => p.timeStamp > elapsed)
  const visible = visibleCount === -1 ? points : points.slice(0, visibleCount)
  if (visible.length < 2) return

  ctx.beginPath()
  ctx.strokeStyle = color
  ctx.lineWidth = 2
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.moveTo(visible[0].x, visible[0].y)
  for (let i = 1; i < visible.length; i++) {
    ctx.lineTo(visible[i].x, visible[i].y)
  }
  ctx.stroke()
}

export function useReplay(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  recording: Recording,
  showOriginal: boolean,
  showSmoothed: boolean,
): {
  play: () => void
  reset: () => void
  redraw: () => void
  replayStatus: ReplayStatus
} {
  const [replayStatus, setReplayStatus] = useState<ReplayStatus>('idle')
  const rafRef = useRef<number | null>(null)
  const lastElapsedRef = useRef(0)
  const [redrawToken, setRedrawToken] = useState(0)

  const duration = useMemo(() => {
    const all = recording.segments.flat()
    return all.length ? Math.max(...all.map((p) => p.timeStamp)) : 0
  }, [recording])

  const draw = useEffectEvent((elapsed: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    lastElapsedRef.current = elapsed
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    if (showOriginal) {
      for (const seg of recording.segments) {
        drawSegmentUpToTime(ctx, seg, elapsed, ORIGINAL_COLOR)
      }
    }

    if (showSmoothed) {
      for (const seg of recording.smoothedSegments) {
        drawSegmentUpToTime(ctx, seg, elapsed, SMOOTHED_COLOR)
      }
    }
  })

  useEffect(() => {
    if (replayStatus !== 'playing') return

    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      if (elapsed >= duration) {
        draw(duration)
        setReplayStatus('finished')
        return
      }
      draw(elapsed)
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [replayStatus, duration])

  // Redraw when visibility toggles or on explicit redraw request
  useEffect(() => {
    if (lastElapsedRef.current > 0) draw(lastElapsedRef.current)
  }, [showOriginal, showSmoothed, redrawToken])

  const play = useCallback(() => setReplayStatus('playing'), [])

  const reset = useCallback(() => {
    setReplayStatus('idle')
    lastElapsedRef.current = 0
    const canvas = canvasRef.current
    canvas?.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height)
  }, [])

  const redraw = useCallback(() => setRedrawToken((t) => t + 1), [])

  return { play, reset, redraw, replayStatus }
}
