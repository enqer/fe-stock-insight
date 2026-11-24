import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { fetchInstrumentValuation } from '@/api/instruments'
import type { ValuationMultiple } from '@/api/instruments/models'

export function useInstrumentValuation(ticker: string, multiple: ValuationMultiple | undefined) {
  return useQuery({
    queryKey: ['instruments', ticker, 'valuation', multiple ?? 'default'],
    queryFn: ({ signal }) => fetchInstrumentValuation(ticker, multiple, signal),
    placeholderData: keepPreviousData,
  })
}
