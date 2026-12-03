import { useQuery } from '@tanstack/react-query'

import { fetchMacroIndicators } from '@/api/macro'

export function useMacroIndicators(country: string) {
  return useQuery({
    queryKey: ['macro-indicators', country],
    queryFn: ({ signal }) => fetchMacroIndicators(country, signal),
  })
}
