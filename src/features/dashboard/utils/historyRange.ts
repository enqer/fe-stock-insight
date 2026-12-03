import { sampleEvery } from '@/shared/lib/sampleEvery'
import type { ValuePoint } from '../types/dashboard.types'

export const HISTORY_RANGES = ['1M', '3M', 'YTD', '1R', '5L'] as const
export type HistoryRange = (typeof HISTORY_RANGES)[number]

const RANGE_TRADING_DAYS: Record<Exclude<HistoryRange, 'YTD'>, number> = { '1M': 21, '3M': 63, '1R': 252, '5L': 1260 }

const FIVE_YEAR_SAMPLING_STEP = 5

function cutToRange(history: ValuePoint[], range: HistoryRange): ValuePoint[] {
  if (range === 'YTD') {
    const lastYear = history[history.length - 1].date.slice(0, 4)
    return history.filter((x) => x.date.slice(0, 4) === lastYear)
  }
  return history.slice(-RANGE_TRADING_DAYS[range])
}

function rebaseBenchmarkToPortfolio(points: ValuePoint[]): ValuePoint[] {
  const benchmarkToPortfolio = points[0].portfolio / points[0].benchmark
  return points.map((x) => ({ ...x, benchmark: x.benchmark * benchmarkToPortfolio }))
}

export function sliceRebasedHistory(history: ValuePoint[], range: HistoryRange): ValuePoint[] {
  if (history.length === 0) return []

  const historyInRange = cutToRange(history, range)
  const samplingStep = range === '5L' ? FIVE_YEAR_SAMPLING_STEP : 1
  const sampledHistory = sampleEvery(historyInRange, samplingStep)
  return rebaseBenchmarkToPortfolio(sampledHistory)
}
