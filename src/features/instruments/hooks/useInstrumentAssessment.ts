import { useQuery } from '@tanstack/react-query'

import { fetchInstrumentAssessment } from '@/api/instruments'

export function useInstrumentAssessment(ticker: string) {
  return useQuery({
    queryKey: ['instruments', ticker, 'assessment'],
    queryFn: ({ signal }) => fetchInstrumentAssessment(ticker, signal),
  })
}
