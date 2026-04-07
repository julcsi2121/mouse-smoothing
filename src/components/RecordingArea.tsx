import { useState, useCallback } from 'react'
import type { Recording, RecordingPhase, ReplayMode } from '../types'
import { ReplayCanvas } from './ReplayCanvas'
import { Toggle } from './Toggle'

type Props = {
  recordingPhase: RecordingPhase
  recording: Recording
  onMouseMove: (x: number, y: number) => void
}

export function RecordingArea({ recordingPhase, recording, onMouseMove }: Props) {
  const [mode, setMode] = useState<ReplayMode>({ showOriginal: true, showSmoothed: true })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (recordingPhase !== 'recording') return
      const rect = e.currentTarget.getBoundingClientRect()
      onMouseMove(e.clientX - rect.left, e.clientY - rect.top)
    },
    [recordingPhase, onMouseMove],
  )

  return (
    <div
      className="relative w-full h-[480px] bg-gray-50 border border-gray-200 rounded-lg overflow-hidden select-none"
      onMouseMove={handleMouseMove}
    >
      {recordingPhase === 'idle' && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
          Press Record, then move your mouse here
        </div>
      )}

      {recordingPhase === 'recording' && (
        <div className="absolute top-3 left-3 flex items-center gap-1.5 text-xs text-red-500 font-medium">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Recording
        </div>
      )}

      {recordingPhase === 'recorded' && (
        <>
          <ReplayCanvas recording={recording} mode={mode} />
          <div className="absolute top-3 right-3 flex items-center gap-4 bg-white/80 backdrop-blur-sm rounded px-3 py-1.5">
            <Toggle
              label="Original"
              color="rgb(59,130,246)"
              checked={mode.showOriginal}
              onChange={(checked) => setMode({ ...mode, showOriginal: checked })}
            />
            <Toggle
              label="Smoothed"
              color="rgb(249,115,22)"
              checked={mode.showSmoothed}
              onChange={(checked) => setMode({ ...mode, showSmoothed: checked })}
            />
          </div>
        </>
      )}
    </div>
  )
}
