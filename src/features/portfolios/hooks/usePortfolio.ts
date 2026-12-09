import { useQuery } from '@tanstack/react-query'

import { fetchPortfolio } from '@/api/portfolios'
import { PORTFOLIOS_QUERY_KEY } from '@/shared/hooks/usePortfolios'

export const portfolioQueryKey = (portfolioId: string) => [...PORTFOLIOS_QUERY_KEY, portfolioId]

export function usePortfolio(portfolioId: string) {
  return useQuery({
    queryKey: portfolioQueryKey(portfolioId),
    queryFn: ({ signal }) => fetchPortfolio(portfolioId, signal),
  })
}
