import { useMemo } from 'react'
import type { MousePoint, Recording, Config } from '../types'
import { segmentPoints } from '../utils/segmentation'
import { applyEMA } from '../utils/smoothing'

export function useProcessing(rawPoints: MousePoint[], config: Config): Recording | null {
  const { gapThreshold, minSegmentLength } = config.segmentation
  const { alpha } = config.smoothing

  return useMemo(() => {
    if (rawPoints.length === 0) return null

    const segments = segmentPoints(rawPoints, { gapThreshold, minSegmentLength })
    if (segments.length === 0) return null

    const smoothedSegments = segments.map((segment) => applyEMA(segment, alpha))
    return { segments, smoothedSegments }
  }, [rawPoints, gapThreshold, minSegmentLength, alpha])
}
