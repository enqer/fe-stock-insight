import { useQuery } from '@tanstack/react-query'

import { fetchInstrumentPrices } from '@/api/instruments'

export function useInstrumentPrices(ticker: string) {
  return useQuery({
    queryKey: ['instruments', ticker, 'prices'],
    queryFn: ({ signal }) => fetchInstrumentPrices(ticker, signal),
  })
}
