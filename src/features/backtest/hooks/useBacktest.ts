import { useQuery } from '@tanstack/react-query'

import { fetchBacktest } from '@/api/backtest'

export function useBacktest() {
  return useQuery({
    queryKey: ['backtest'],
    queryFn: ({ signal }) => fetchBacktest(signal),
  })
}
