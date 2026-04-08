export type MousePoint = {
  readonly x: number
  readonly y: number
  readonly timeStamp: number // ms from recording start
}

export type Recording = {
  readonly segments: readonly (readonly MousePoint[])[]
  readonly smoothedSegments: readonly (readonly MousePoint[])[]
}

export type Config = {
  readonly gapThreshold: number    // ms — gap between points that starts a new segment
  readonly alpha: number           // EMA factor: 0 < α ≤ 1 (lower = smoother)
}

export type RecordingPhase = 'idle' | 'recording' | 'recorded'

export const DEFAULT_CONFIG = {
  gapThreshold: 100,
  alpha: 0.3,
} as const satisfies Config
