import { useMutation, useQueryClient } from '@tanstack/react-query'

import { addCashFlow } from '@/api/portfolios'
import type { CashFlow } from '@/api/portfolios/models'
import { portfolioQueryKey } from '@/shared/hooks/usePortfolios'

export function useAddCashFlow(portfolioId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (cashFlow: CashFlow) => addCashFlow(portfolioId, cashFlow),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: portfolioQueryKey(portfolioId) }),
  })
}
