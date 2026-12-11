import type { SortingState } from '@tanstack/react-table'

import { SCREENER_GATE_PARAM, SCREENER_PASSING_GATE } from '@/shared/config/screenerLinks'
import { SCREENER_GROUPS, SCREENER_METRICS, type ScreenerGroup } from '../config/screenerMetrics'
import type { ScreenerFilters } from './screenerFilter'
import { ALL_SECTORS } from './sectorFilter'

export type ScreenerUrlState = { filters: ScreenerFilters; view: ScreenerGroup; sorting: SortingState; search: string }

export const DEFAULT_SORTING: SortingState = [{ id: 'marketCap', desc: true }]

const DEFAULT_VIEW = SCREENER_GROUPS[0]
const ONLY_WATCHED_PARAM = '1'
const DESCENDING_PREFIX = '-'

const numberOrEmpty = (text: string | null) => (text?.trim() && Number.isFinite(Number(text)) ? text : '')

const sortingText = (sorting: SortingState) =>
  sorting.map((x) => (x.desc ? `${DESCENDING_PREFIX}${x.id}` : x.id)).join(',')

function sortingFrom(text: string | null): SortingState {
  if (text === null) return DEFAULT_SORTING
  return text
    .split(',')
    .filter((x) => x !== '')
    .map((x) => (x.startsWith(DESCENDING_PREFIX) ? { id: x.slice(1), desc: true } : { id: x, desc: false }))
}

export function screenerUrlStateFrom(params: URLSearchParams): ScreenerUrlState {
  return {
    filters: {
      sector: params.get('sector') ?? ALL_SECTORS,
      onlyPassingGate: params.get(SCREENER_GATE_PARAM) === SCREENER_PASSING_GATE,
      onlyWatched: params.get('watched') === ONLY_WATCHED_PARAM,
      ranges: Object.fromEntries(
        SCREENER_METRICS.map(({ key }) => [
          key,
          { min: numberOrEmpty(params.get(`${key}Min`)), max: numberOrEmpty(params.get(`${key}Max`)) },
        ]),
      ),
    },
    view: SCREENER_GROUPS.find((x) => x === params.get('view')) ?? DEFAULT_VIEW,
    sorting: sortingFrom(params.get('sort')),
    search: params.get('q') ?? '',
  }
}

export function screenerSearchParams({ filters, view, sorting, search }: ScreenerUrlState): URLSearchParams {
  const params = new URLSearchParams()
  if (view !== DEFAULT_VIEW) params.set('view', view)
  if (search) params.set('q', search)
  if (sortingText(sorting) !== sortingText(DEFAULT_SORTING)) params.set('sort', sortingText(sorting))
  if (filters.sector !== ALL_SECTORS) params.set('sector', filters.sector)
  if (filters.onlyPassingGate) params.set(SCREENER_GATE_PARAM, SCREENER_PASSING_GATE)
  if (filters.onlyWatched) params.set('watched', ONLY_WATCHED_PARAM)
  for (const { key } of SCREENER_METRICS) {
    const range = filters.ranges[key]
    if (range?.min) params.set(`${key}Min`, range.min)
    if (range?.max) params.set(`${key}Max`, range.max)
  }
  return params
}
