import type { ScreenerCompany } from '@/api/screener/models'
import { SCREENER_METRICS, type ScreenerMetric } from '../config/screenerMetrics'
import { ALL_SECTORS } from './sectorFilter'

export type MetricRange = { min: string; max: string }

export type MetricRanges = Partial<Record<ScreenerMetric, MetricRange>>

export type ScreenerFilters = { sector: string; onlyPassingGate: boolean; onlyWatched: boolean; ranges: MetricRanges }

export const NO_FILTERS: ScreenerFilters = {
  sector: ALL_SECTORS,
  onlyPassingGate: false,
  onlyWatched: false,
  ranges: {},
}

export const isRangeSet = (range: MetricRange | undefined) => Boolean(range?.min || range?.max)

export const matchesSearch = (company: ScreenerCompany, search: string) =>
  `${company.ticker} ${company.name}`.toLowerCase().includes(search.toLowerCase())

const boundOf = (text: string | undefined) => (text ? Number(text) : undefined)

export function matchesRanges(company: ScreenerCompany, ranges: MetricRanges): boolean {
  return SCREENER_METRICS.every(({ key, displayDivisor = 1 }) => {
    const min = boundOf(ranges[key]?.min)
    const max = boundOf(ranges[key]?.max)
    if (min === undefined && max === undefined) return true

    const value = company[key]
    if (value === null) return false
    const displayedValue = value / displayDivisor
    return (min === undefined || displayedValue >= min) && (max === undefined || displayedValue <= max)
  })
}
