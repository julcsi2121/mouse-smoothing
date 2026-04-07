export type MousePoint = {
  x: number
  y: number
  t: number // ms from recording start
}

export type Segment = {
  points: MousePoint[]
}

export type Recording = {
  segments: Segment[]
  smoothedSegments?: Segment[]
}

export type Config = {
  segmentation: {
    gapThreshold: number    // ms — gap between points that starts a new segment
    minSegmentLength: number // minimum points to keep a segment
  }
  smoothing: {
    alpha: number           // EMA factor: 0 < α ≤ 1 (lower = smoother)
  }
}

export type RecordingState = 'idle' | 'recording' | 'recorded'

export type ReplayMode = {
  showOriginal: boolean
  showSmoothed: boolean
}

export const DEFAULT_CONFIG: Config = {
  segmentation: {
    gapThreshold: 100,
    minSegmentLength: 2,
  },
  smoothing: {
    alpha: 0.3,
  },
}
