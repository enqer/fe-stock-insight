import { useQuery } from '@tanstack/react-query'

import { fetchMacroIndicatorValues } from '@/api/macro'

export function useMacroIndicatorValues(id: string) {
  return useQuery({
    queryKey: ['macro-indicators', id, 'values'],
    queryFn: ({ signal }) => fetchMacroIndicatorValues(id, signal),
  })
}
