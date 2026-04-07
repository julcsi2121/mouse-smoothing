import type { Config, RecordingState, ReplayMode } from '../types'

type Props = {
  recordingPhase: RecordingState
  config: Config
  mode: ReplayMode
  onStart: () => void
  onStop: () => void
  onReset: () => void
  onConfigChange: (config: Config) => void
  onModeChange: (mode: ReplayMode) => void
}

const BUTTON_BASE = 'px-4 py-2 text-sm font-medium rounded transition-colors'

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  format?: (value: number) => string
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-36 text-sm text-gray-600 shrink-0">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 accent-blue-500"
      />
      <span className="w-14 text-right text-sm text-gray-500 tabular-nums">
        {format ? format(value) : value}
      </span>
    </div>
  )
}

function Toggle({
  label,
  color,
  checked,
  onChange,
}: {
  label: string
  color: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center transition-colors ${checked ? 'border-transparent' : 'border-gray-300 bg-white'}`}
        style={checked ? { backgroundColor: color } : undefined}
      >
        {checked && (
          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none">
            <path
              d="M1.5 5l2.5 2.5 4.5-4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  )
}

export function Controls({
  recordingPhase,
  config,
  mode,
  onStart,
  onStop,
  onReset,
  onConfigChange,
  onModeChange,
}: Props) {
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

        {recordingPhase === 'recorded' && (
          <div className="flex items-center gap-4 ml-4">
            <Toggle
              label="Original"
              color="rgb(59,130,246)"
              checked={mode.showOriginal}
              onChange={(checked) => onModeChange({ ...mode, showOriginal: checked })}
            />
            <Toggle
              label="Smoothed"
              color="rgb(249,115,22)"
              checked={mode.showSmoothed}
              onChange={(checked) => onModeChange({ ...mode, showSmoothed: checked })}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2.5 pt-2 border-t border-gray-100">
        <Slider
          label="Gap threshold"
          value={config.segmentation.gapThreshold}
          min={50}
          max={500}
          step={10}
          onChange={(value) =>
            onConfigChange({
              ...config,
              segmentation: { ...config.segmentation, gapThreshold: value },
            })
          }
          format={(value) => `${value} ms`}
        />
        <Slider
          label="Min segment pts"
          value={config.segmentation.minSegmentLength}
          min={2}
          max={20}
          step={1}
          onChange={(value) =>
            onConfigChange({
              ...config,
              segmentation: { ...config.segmentation, minSegmentLength: value },
            })
          }
        />
        <Slider
          label="EMA alpha (α)"
          value={config.smoothing.alpha}
          min={0.05}
          max={1}
          step={0.05}
          onChange={(value) => onConfigChange({ ...config, smoothing: { alpha: value } })}
          format={(value) => value.toFixed(2)}
        />
      </div>
    </div>
  )
}
