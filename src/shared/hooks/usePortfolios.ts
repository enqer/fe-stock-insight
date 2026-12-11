import { useQuery } from '@tanstack/react-query'

import { fetchPortfolios } from '@/api/portfolios'

export const PORTFOLIOS_QUERY_KEY = ['portfolios']

export const portfolioQueryKey = (portfolioId: string) => [...PORTFOLIOS_QUERY_KEY, portfolioId]

export function usePortfolios() {
  return useQuery({ queryKey: PORTFOLIOS_QUERY_KEY, queryFn: ({ signal }) => fetchPortfolios(signal) })
}
