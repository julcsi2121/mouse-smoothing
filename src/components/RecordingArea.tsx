import { useCallback } from 'react'
import type { Recording, RecordingState, ReplayMode } from '../types'
import { ReplayCanvas } from './ReplayCanvas'

type Props = {
  recordingPhase: RecordingState
  recording: Recording | null
  mode: ReplayMode
  onMouseMove: (x: number, y: number) => void
}

export function RecordingArea({ recordingPhase, recording, mode, onMouseMove }: Props) {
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

      {recordingPhase === 'recorded' && recording && (
        <ReplayCanvas recording={recording} mode={mode} />
      )}
    </div>
  )
}
