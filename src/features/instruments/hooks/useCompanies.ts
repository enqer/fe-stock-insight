import { useQuery } from '@tanstack/react-query'

import { fetchCompanies } from '@/api/instruments'

export function useCompanies() {
  return useQuery({ queryKey: ['companies'], queryFn: ({ signal }) => fetchCompanies(signal) })
}
