import { useRef, useEffect } from 'react'
import type { Recording } from '../types'
import { useReplay } from '../hooks/useReplay'

type Props = {
  recording: Recording
  showOriginal: boolean
  showSmoothed: boolean
}

const buttonConfig = {
  idle:     { label: 'Play',  action: 'play' },
  playing:  { label: 'Stop',  action: 'reset' },
  finished: { label: 'Reset', action: 'reset' },
} as const

export function ReplayCanvas({ recording, showOriginal, showSmoothed }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { play, reset, redraw, replayStatus } = useReplay(canvasRef, recording, showOriginal, showSmoothed)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const observer = new ResizeObserver(() => {
      canvas.width = container.offsetWidth
      canvas.height = container.offsetHeight
      redraw()
    })

    observer.observe(container)
    return () => observer.disconnect()
  }, [redraw])

  const { label, action } = buttonConfig[replayStatus]

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      <canvas ref={canvasRef} className="absolute inset-0" />

      <div className="absolute bottom-3 right-3 flex gap-2 pointer-events-auto">
        <button
          onClick={action === 'play' ? play : reset}
          className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded shadow-sm hover:bg-gray-50 transition-colors"
        >
          {label}
        </button>
      </div>
    </div>
  )
}
