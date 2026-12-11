import { useMutation, useQueryClient } from '@tanstack/react-query'

import { addTrade } from '@/api/portfolios'
import type { Trade } from '@/api/portfolios/models'
import { portfolioQueryKey } from '@/shared/hooks/usePortfolios'

export function useAddTrade(portfolioId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (trade: Trade) => addTrade(portfolioId, trade),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: portfolioQueryKey(portfolioId) }),
  })
}
