import { useQuery } from '@tanstack/react-query'

import { fetchWatchlist } from '@/api/watchlist'

export const WATCHLIST_QUERY_KEY = ['watchlist']

export function useWatchlist() {
  return useQuery({ queryKey: WATCHLIST_QUERY_KEY, queryFn: ({ signal }) => fetchWatchlist(signal) })
}
