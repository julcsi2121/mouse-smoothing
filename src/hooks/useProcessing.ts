import { useMemo } from 'react'
import type { MousePoint, Recording, Config } from '../types'
import { segmentPoints } from '../utils/segmentation'
import { applyEMA } from '../utils/smoothing'

export function useProcessing(rawPoints: MousePoint[], config: Config): Recording {
  const { gapThreshold, alpha } = config

  return useMemo(() => {
    const segments = segmentPoints(rawPoints, gapThreshold)
    const smoothedSegments = segments.map((segment) => applyEMA(segment, alpha))
    return { segments, smoothedSegments }
  }, [rawPoints, gapThreshold, alpha])
}
