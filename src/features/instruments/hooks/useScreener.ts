import { useQuery } from '@tanstack/react-query'

import { fetchScreener } from '@/api/screener'

export function useScreener() {
  return useQuery({ queryKey: ['screener'], queryFn: ({ signal }) => fetchScreener(signal) })
}
