import { useState, useRef, useCallback } from 'react'
import type { MousePoint } from '../types'

export function useRawCapture() {
  const [rawPoints, setRawPoints] = useState<MousePoint[]>([])
  const recordingStartTimeRef = useRef<number | null>(null)
  const pointsBufferRef = useRef<MousePoint[]>([])

  // Called when recording begins — resets buffer and records start time
  const startCapture = useCallback(() => {
    recordingStartTimeRef.current = performance.now()
    pointsBufferRef.current = []
    setRawPoints([])
  }, [])

  // Called on every mousemove — accumulates into a ref to avoid per-event re-renders
  const addPoint = useCallback((x: number, y: number) => {
    if (recordingStartTimeRef.current === null) return
    const timeStamp = performance.now() - recordingStartTimeRef.current
    pointsBufferRef.current.push({ x, y, timeStamp })
  }, [])

  // Called when recording stops — flushes the buffer into state for processing
  const stopCapture = useCallback(() => {
    setRawPoints(pointsBufferRef.current)
  }, [])

  const reset = useCallback(() => {
    recordingStartTimeRef.current = null
    pointsBufferRef.current = []
    setRawPoints([])
  }, [])

  return { rawPoints, startCapture, addPoint, stopCapture, reset }
}
