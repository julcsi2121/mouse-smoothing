import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import type { Recording } from '../types'

export type ReplayStatus = 'idle' | 'playing' | 'finished'

const ORIGINAL_COLOR = 'rgba(59, 130, 246, 0.8)'  // blue-500
const SMOOTHED_COLOR = 'rgba(249, 115, 22, 0.9)'   // orange-500

function drawSegmentUpToTime(
  ctx: CanvasRenderingContext2D,
  points: { x: number; y: number; timeStamp: number }[],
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
<<<<<<< HEAD
  mode: ReplayMode,
=======
  showOriginal: boolean,
  showSmoothed: boolean,
>>>>>>> claude/wonderful-morse
) {
  const [replayStatus, setReplayStatus] = useState<ReplayStatus>('idle')
  const replayStartTimeRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)
  const lastElapsedRef = useRef(0)

  // Keep visibility in refs so draw() stays stable while reading the latest values
  const showOriginalRef = useRef(showOriginal)
  showOriginalRef.current = showOriginal
  const showSmoothedRef = useRef(showSmoothed)
  showSmoothedRef.current = showSmoothed

  const duration = useMemo(() => {
    let max = 0
    for (const seg of recording.segments) {
      for (const p of seg) if (p.timeStamp > max) max = p.timeStamp
    }
    return max
  }, [recording])

  const draw = useCallback(
    (elapsed: number) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      lastElapsedRef.current = elapsed
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (showOriginalRef.current) {
        for (const seg of recording.segments) {
          drawSegmentUpToTime(ctx, seg, elapsed, ORIGINAL_COLOR)
        }
      }

<<<<<<< HEAD
      if (showSmoothed) {
=======
      if (showSmoothedRef.current) {
>>>>>>> claude/wonderful-morse
        for (const seg of recording.smoothedSegments) {
          drawSegmentUpToTime(ctx, seg, elapsed, SMOOTHED_COLOR)
        }
      }
    },
    [canvasRef, recording],
  )

  // Redraws at the last known elapsed — used when mode toggles or canvas resizes
  const redraw = useCallback(() => {
    draw(lastElapsedRef.current)
  }, [draw])

  const tick = useCallback(
    (now: number) => {
      if (replayStartTimeRef.current === null) return
      const elapsed = now - replayStartTimeRef.current

      if (elapsed >= duration) {
        draw(duration)
        setReplayStatus('finished')
        return
      }

      draw(elapsed)
      rafRef.current = requestAnimationFrame(tick)
    },
    [draw, duration],
  )

  const play = useCallback(() => {
    setReplayStatus('playing')
    replayStartTimeRef.current = performance.now()
    rafRef.current = requestAnimationFrame(tick)
  }, [tick])

  const reset = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    setReplayStatus('idle')
    lastElapsedRef.current = 0
    const canvas = canvasRef.current
    canvas?.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height)
  }, [canvasRef])

  // Redraw when visibility toggles
  useEffect(() => {
    if (lastElapsedRef.current > 0) {
      draw(lastElapsedRef.current)
    }
  }, [showOriginal, showSmoothed, draw])

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return { play, reset, redraw, replayStatus }
}
