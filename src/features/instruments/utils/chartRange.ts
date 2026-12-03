import type { PricePoint, ValuationPoint } from '@/api/instruments/models'
import { sampleEvery } from '@/shared/lib/sampleEvery'
import { sliceFromMonthsBefore } from '@/shared/lib/sliceFromMonthsBefore'
import { hasValue } from '../config/valuationMultiples'

export const CHART_RANGES = ['1M', '3M', '1R', '5L', 'Maks'] as const
export type ChartRange = (typeof CHART_RANGES)[number]

const RANGE_MONTHS: Record<Exclude<ChartRange, 'Maks'>, number> = { '1M': 1, '3M': 3, '1R': 12, '5L': 60 }

const MAX_CHART_POINTS = 600

function pointsInRange<TPoint extends { date: string }>(points: TPoint[], range: ChartRange): TPoint[] {
  return sliceFromMonthsBefore(points, (x) => x.date, range === 'Maks' ? undefined : RANGE_MONTHS[range])
}

export function pricesForChart(prices: PricePoint[], range: ChartRange): PricePoint[] {
  const pricesInRange = pointsInRange(prices, range)
  const samplingStep = Math.ceil(pricesInRange.length / MAX_CHART_POINTS)
  return sampleEvery(pricesInRange, samplingStep)
}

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
