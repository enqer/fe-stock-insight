import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createPortfolio } from '@/api/portfolios'
import { PORTFOLIOS_QUERY_KEY } from '@/shared/hooks/usePortfolios'

export function useCreatePortfolio() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createPortfolio,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PORTFOLIOS_QUERY_KEY }),
  })
}
