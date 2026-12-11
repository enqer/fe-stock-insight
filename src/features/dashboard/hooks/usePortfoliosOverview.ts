import { useQueries } from '@tanstack/react-query'

import { fetchPortfolio } from '@/api/portfolios'
import type { Portfolio } from '@/api/portfolios/models'
import { portfolioQueryKey, usePortfolios } from '@/shared/hooks/usePortfolios'

export function usePortfoliosOverview() {
  const { data: summaries, isError: hasListFailed } = usePortfolios()
  return useQueries({
    queries: (summaries ?? []).map((x) => ({
      queryKey: portfolioQueryKey(x.id),
      queryFn: ({ signal }: { signal: AbortSignal }) => fetchPortfolio(x.id, signal),
    })),
    combine: (results) => {
      const portfolios = results.map((x) => x.data)
      return {
        portfolios: summaries && portfolios.every((x): x is Portfolio => x !== undefined) ? portfolios : undefined,
        isError: hasListFailed || results.some((x) => x.isError),
      }
    },
  })
}
