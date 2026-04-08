import type { Config, RecordingPhase } from '../types'
import { Slider } from './Slider'

type ControlProps = {
  recordingPhase: RecordingPhase
  config: Config
  onStart: () => void
  onStop: () => void
  onReset: () => void
  onConfigChange: (config: Config) => void
}

const BUTTON_BASE = 'px-4 py-2 text-sm font-medium rounded transition-colors'

export function Controls({
  recordingPhase,
  config,
  onStart,
  onStop,
  onReset,
  onConfigChange,
}: ControlProps) {
  return (
    <div className="flex flex-col gap-4 p-4 bg-white border border-gray-200 rounded-lg">
      <div className="flex items-center gap-2">
        {recordingPhase === 'idle' && (
          <button
            onClick={onStart}
            className={`${BUTTON_BASE} bg-red-500 text-white hover:bg-red-600`}
          >
            Record
          </button>
        )}
        {recordingPhase === 'recording' && (
          <button
            onClick={onStop}
            className={`${BUTTON_BASE} bg-gray-800 text-white hover:bg-gray-900`}
          >
            Stop
          </button>
        )}
        {recordingPhase === 'recorded' && (
          <button
            onClick={onReset}
            className={`${BUTTON_BASE} bg-white border border-gray-300 text-gray-700 hover:bg-gray-50`}
          >
            New Recording
          </button>
        )}

      </div>

      <div className="flex flex-col gap-2.5 pt-2 border-t border-gray-100">
        <Slider
          label="Gap threshold"
          value={config.gapThreshold}
          min={50}
          max={500}
          step={10}
          onChange={(value) => onConfigChange({ ...config, gapThreshold: value })}
          format={(value) => `${value} ms`}
        />
        <Slider
          label="EMA alpha (α)"
          value={config.alpha}
          min={0.05}
          max={1}
          step={0.05}
          onChange={(value) => onConfigChange({ ...config, alpha: value })}
          format={(value) => value.toFixed(2)}
        />
      </div>
    </div>
  )
}
