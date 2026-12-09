import { useMutation, useQueryClient } from '@tanstack/react-query'

import { renamePortfolio } from '@/api/portfolios'
import { PORTFOLIOS_QUERY_KEY } from '@/shared/hooks/usePortfolios'

export function useRenamePortfolio(portfolioId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (name: string) => renamePortfolio(portfolioId, name),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PORTFOLIOS_QUERY_KEY }),
  })
}
