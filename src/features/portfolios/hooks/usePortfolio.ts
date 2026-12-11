import { useQuery } from '@tanstack/react-query'

import { fetchPortfolio } from '@/api/portfolios'
import { portfolioQueryKey } from '@/shared/hooks/usePortfolios'

export function usePortfolio(portfolioId: string) {
  return useQuery({
    queryKey: portfolioQueryKey(portfolioId),
    queryFn: ({ signal }) => fetchPortfolio(portfolioId, signal),
  })
}
