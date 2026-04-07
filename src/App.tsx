import { useState, useCallback } from 'react'
import { DEFAULT_CONFIG } from './types'
import type { Config, RecordingPhase } from './types'
import { useCapture } from './hooks/useCapture'
import { useProcessing } from './hooks/useProcessing'
import { RecordingArea } from './components/RecordingArea'
import { Controls } from './components/Controls'

export default function App() {
  const [config, setConfig] = useState<Config>(DEFAULT_CONFIG)
  const [recordingPhase, setRecordingPhase] = useState<RecordingPhase>('idle')

  const { rawPoints, startCapture, addPoint, stopCapture, resetCapture } = useCapture()
  const recording = useProcessing(rawPoints, config)

  const handleStart = useCallback(() => {
    startCapture()
    setRecordingPhase('recording')
  }, [startCapture])

  const handleStop = useCallback(() => {
    stopCapture()
    setRecordingPhase('recorded')
  }, [stopCapture])

  const handleReset = useCallback(() => {
    resetCapture()
    setRecordingPhase('idle')
  }, [resetCapture])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-3xl flex flex-col gap-4">
        <h1 className="text-xl font-semibold text-gray-800">Mouse Smoothing</h1>

        <RecordingArea
          recordingPhase={recordingPhase}
          recording={recording}
          onMouseMove={addPoint}
        />

        <Controls
          recordingPhase={recordingPhase}
          config={config}
          onStart={handleStart}
          onStop={handleStop}
          onReset={handleReset}
          onConfigChange={setConfig}
        />
      </div>
    </div>
  )
}
