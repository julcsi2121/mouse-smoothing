import { useState, useCallback } from 'react'
import type { RecordingState } from '../types'

export function useRecordingState() {
  const [recordingPhase, setRecordingPhase] = useState<RecordingState>('idle')

  const start = useCallback(() => setRecordingPhase('recording'), [])
  const stop = useCallback(() => setRecordingPhase('recorded'), [])
  const reset = useCallback(() => setRecordingPhase('idle'), [])

  return { recordingPhase, start, stop, reset }
}
