import { useQuery } from '@tanstack/react-query'

import { isNotFound } from '@/api/client'
import { fetchInstrument } from '@/api/instruments'

const retryUnlessNotFound = (failureCount: number, error: Error) => !isNotFound(error) && failureCount < 1

export function useInstrument(ticker: string) {
  return useQuery({
    queryKey: ['instruments', ticker],
    queryFn: ({ signal }) => fetchInstrument(ticker, signal),
    retry: retryUnlessNotFound,
  })
}
