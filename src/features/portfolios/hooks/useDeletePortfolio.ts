import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deletePortfolio } from '@/api/portfolios'
import { PORTFOLIOS_QUERY_KEY } from '@/shared/hooks/usePortfolios'

export function useDeletePortfolio(portfolioId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => deletePortfolio(portfolioId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PORTFOLIOS_QUERY_KEY, exact: true }),
  })
}
