import { useQuery } from '@tanstack/react-query'

import { DASHBOARD_MOCK } from '../mocks/dashboard.mock'

export function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => DASHBOARD_MOCK,
  })
}
