import type { ValuationPoint } from '@/api/instruments/models'
import { MAX_CHART_POINTS, pointsInRange, type ChartRange } from '@/shared/lib/chartRange'
import { hasValue } from '../config/valuationMultiples'

export function valuationPointsForChart(points: ValuationPoint[], range: ChartRange): ValuationPoint[] {
  const valuationInRange = pointsInRange(points, range)
  const samplingStep = Math.ceil(valuationInRange.length / MAX_CHART_POINTS)
  if (samplingStep <= 1) return valuationInRange

  const lastIndex = valuationInRange.length - 1
  const valuePresenceDiffers = (i: number, neighbour: number) =>
    neighbour >= 0 && neighbour <= lastIndex && hasValue(valuationInRange[i]) !== hasValue(valuationInRange[neighbour])
  const valueAppearsOrDisappears = (i: number) => valuePresenceDiffers(i, i - 1) || valuePresenceDiffers(i, i + 1)
  return valuationInRange.filter((_, i) => i % samplingStep === 0 || i === lastIndex || valueAppearsOrDisappears(i))
}
