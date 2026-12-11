import type { SortingState } from '@tanstack/react-table'

import { NO_FILTERS, type ScreenerFilters } from '../utils/screenerFilter'
import { DEFAULT_SORTING } from '../utils/screenerUrlState'

type ScreenerPreset = { label: string; filters: ScreenerFilters; sorting: SortingState }

export const SCREENER_PRESETS: ScreenerPreset[] = [
  {
    label: 'Tanie i rentowne',
    filters: {
      ...NO_FILTERS,
      ranges: { priceToEarnings: { min: '3', max: '10' }, returnOnEquity: { min: '15', max: '' } },
    },
    sorting: [{ id: 'priceToEarnings', desc: false }],
  },
  {
    label: 'Dywidendowe',
    filters: { ...NO_FILTERS, ranges: { dividendYield: { min: '5', max: '15' } } },
    sorting: [{ id: 'dividendYield', desc: true }],
  },
  {
    label: 'Rosnące',
    filters: { ...NO_FILTERS, ranges: { revenueGrowth: { min: '20', max: '' } } },
    sorting: [{ id: 'revenueGrowth', desc: true }],
  },
  { label: 'Przechodzą bramkę', filters: { ...NO_FILTERS, onlyPassingGate: true }, sorting: DEFAULT_SORTING },
]
