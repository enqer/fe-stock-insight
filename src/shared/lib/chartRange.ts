import { sampleEvery } from './sampleEvery'
import { sliceFromMonthsBefore } from './sliceFromMonthsBefore'

export const CHART_RANGES = ['1M', '3M', '1R', '5L', 'Maks'] as const
export type ChartRange = (typeof CHART_RANGES)[number]

const RANGE_MONTHS: Record<Exclude<ChartRange, 'Maks'>, number> = { '1M': 1, '3M': 3, '1R': 12, '5L': 60 }

export const MAX_CHART_POINTS = 600

export function pointsInRange<TPoint extends { date: string }>(points: TPoint[], range: ChartRange): TPoint[] {
  return sliceFromMonthsBefore(points, (x) => x.date, range === 'Maks' ? undefined : RANGE_MONTHS[range])
}

export function pricesForChart<TPoint extends { date: string }>(prices: TPoint[], range: ChartRange): TPoint[] {
  const pricesInRange = pointsInRange(prices, range)
  const samplingStep = Math.ceil(pricesInRange.length / MAX_CHART_POINTS)
  return sampleEvery(pricesInRange, samplingStep)
}
