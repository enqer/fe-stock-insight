import type { PricePoint } from '@/api/instruments/models'
import { changePercent } from '@/shared/lib/changePercent'

const SESSIONS_PER_MONTH = 21

export function volumeVsMonthAveragePercent(prices: PricePoint[]): number | undefined {
  const lastVolume = prices.at(-1)?.volume
  const sessionsBeforeLast = prices.slice(0, -1)
  const monthVolumes = sessionsBeforeLast
    .slice(-SESSIONS_PER_MONTH)
    .map((x) => x.volume)
    .filter((x): x is number => x !== null)
  if (lastVolume === null || lastVolume === undefined || monthVolumes.length === 0) return undefined

  const average = monthVolumes.reduce((sum, x) => sum + x, 0) / monthVolumes.length
  return average > 0 ? changePercent(average, lastVolume) : undefined
}
