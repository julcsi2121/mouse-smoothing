import { useState, useRef, useCallback } from 'react'
import type { MousePoint } from '../types'

export function useCapture(): {
  rawPoints: MousePoint[]
  startCapture: () => void
  addPoint: (x: number, y: number) => void
  stopCapture: () => void
  resetCapture: () => void
} {
  const [rawPoints, setRawPoints] = useState<MousePoint[]>([])
  const recordingStartTimeRef = useRef<number | null>(null)
  const pointsBufferRef = useRef<MousePoint[]>([])

  const startCapture = useCallback(() => {
    pointsBufferRef.current = []
    setRawPoints([])
    recordingStartTimeRef.current = performance.now()
  }, [])

  const addPoint = useCallback((x: number, y: number) => {
    if (recordingStartTimeRef.current === null) return

    const timeStamp = performance.now() - recordingStartTimeRef.current
    pointsBufferRef.current.push({ x, y, timeStamp })
  }, [])

  const stopCapture = useCallback(() => {
    setRawPoints([...pointsBufferRef.current])
    recordingStartTimeRef.current = null
  }, [])

  const resetCapture = useCallback(() => {
    recordingStartTimeRef.current = null
    pointsBufferRef.current = []
    setRawPoints([])
  }, [])

  return { rawPoints, startCapture, addPoint, stopCapture, resetCapture }
}
