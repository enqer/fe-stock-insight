import { useQuery } from '@tanstack/react-query'

import { fetchInstrumentFundamentals } from '@/api/instruments'

export function useInstrumentFundamentals(ticker: string, isStock: boolean) {
  return useQuery({
    queryKey: ['instruments', ticker, 'fundamentals'],
    queryFn: ({ signal }) => fetchInstrumentFundamentals(ticker, signal),
    enabled: isStock,
  })
}
