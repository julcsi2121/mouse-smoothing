import { useState, useCallback } from 'react'
import { DEFAULT_CONFIG } from './types'
import type { Config, ReplayMode } from './types'
import { useRecordingState } from './hooks/useRecordingState'
import { useRawCapture } from './hooks/useRawCapture'
import { useProcessing } from './hooks/useProcessing'
import { RecordingArea } from './components/RecordingArea'
import { Controls } from './components/Controls'

export default function App() {
  const [config, setConfig] = useState<Config>(DEFAULT_CONFIG)
  const [mode, setMode] = useState<ReplayMode>({ showOriginal: true, showSmoothed: true })

  const { recordingPhase, start, stop, reset } = useRecordingState()
  const { rawPoints, startCapture, addPoint, stopCapture, reset: resetCapture } = useRawCapture()

  const recording = useProcessing(rawPoints, config)

  const handleStart = useCallback(() => {
    startCapture()
    start()
  }, [startCapture, start])

  const handleStop = useCallback(() => {
    stopCapture()
    stop()
  }, [stopCapture, stop])

  const handleReset = useCallback(() => {
    resetCapture()
    reset()
  }, [resetCapture, reset])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-3xl flex flex-col gap-4">
        <h1 className="text-xl font-semibold text-gray-800">Mouse Smoothing</h1>

        <RecordingArea
          recordingPhase={recordingPhase}
          recording={recording}
          mode={mode}
          onMouseMove={addPoint}
        />

        <Controls
          recordingPhase={recordingPhase}
          config={config}
          mode={mode}
          onStart={handleStart}
          onStop={handleStop}
          onReset={handleReset}
          onConfigChange={setConfig}
          onModeChange={setMode}
        />
      </div>
    </div>
  )
}
