import { useRef, useEffect } from 'react'
import type { Recording } from '../types'
import { useReplay } from '../hooks/useReplay'

type Props = {
  recording: Recording
  showOriginal: boolean
  showSmoothed: boolean
}

export function ReplayCanvas({ recording, showOriginal, showSmoothed }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { play, reset, redraw, replayStatus } = useReplay(canvasRef, recording, showOriginal, showSmoothed)

  // Keep a stable ref to redraw so the ResizeObserver always calls the latest version
  const redrawRef = useRef(redraw)
  redrawRef.current = redraw

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const observer = new ResizeObserver(() => {
      canvas.width = container.offsetWidth
      canvas.height = container.offsetHeight
      redrawRef.current()
    })

    observer.observe(container)
    canvas.width = container.offsetWidth
    canvas.height = container.offsetHeight

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      <canvas ref={canvasRef} className="absolute inset-0" />

      <div className="absolute bottom-3 right-3 flex gap-2 pointer-events-auto">
        {replayStatus !== 'playing' && (
          <button
            onClick={replayStatus === 'finished' ? reset : play}
            className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded shadow-sm hover:bg-gray-50 transition-colors"
          >
            {replayStatus === 'finished' ? 'Reset' : 'Play'}
          </button>
        )}
        {replayStatus === 'playing' && (
          <button
            onClick={reset}
            className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded shadow-sm hover:bg-gray-50 transition-colors"
          >
            Stop
          </button>
        )}
      </div>
    </div>
  )
}
