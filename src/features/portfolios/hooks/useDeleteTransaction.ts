import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteTransaction } from '@/api/portfolios'
import { portfolioQueryKey } from './usePortfolio'

export function useDeleteTransaction(portfolioId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (transactionId: string) => deleteTransaction(portfolioId, transactionId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: portfolioQueryKey(portfolioId) }),
  })
}
