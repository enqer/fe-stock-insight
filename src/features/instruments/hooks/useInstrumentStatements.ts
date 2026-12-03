import { useQuery } from '@tanstack/react-query'

import { fetchInstrumentStatements } from '@/api/instruments'

export function useInstrumentStatements(ticker: string) {
  return useQuery({
    queryKey: ['instruments', ticker, 'statements'],
    queryFn: ({ signal }) => fetchInstrumentStatements(ticker, signal),
  })
}
