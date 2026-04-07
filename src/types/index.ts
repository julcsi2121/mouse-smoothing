export type MousePoint = {
  x: number
  y: number
  timeStamp: number // ms from recording start
}

export type Recording = {
  segments: MousePoint[][]
  smoothedSegments: MousePoint[][]
}

export type Config = {
  gapThreshold: number    // ms — gap between points that starts a new segment
  alpha: number           // EMA factor: 0 < α ≤ 1 (lower = smoother)
}

export type RecordingPhase = 'idle' | 'recording' | 'recorded'
<<<<<<< HEAD

export type ReplayMode = {
  showOriginal: boolean
  showSmoothed: boolean
}
=======
>>>>>>> claude/wonderful-morse

export const DEFAULT_CONFIG: Config = {
  gapThreshold: 100,
  alpha: 0.3,
}
