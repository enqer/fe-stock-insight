import { useQuery } from '@tanstack/react-query'

import { fetchScreenerVerdicts } from '@/api/screener'

export function useScreenerVerdicts() {
  return useQuery({ queryKey: ['screener', 'verdicts'], queryFn: ({ signal }) => fetchScreenerVerdicts(signal) })
}
