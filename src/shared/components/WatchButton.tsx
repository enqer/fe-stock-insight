import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Star } from 'lucide-react'
import { cn } from 'cn'

import { addToWatchlist, removeFromWatchlist } from '@/api/watchlist'
import { Button } from '@/shared/components/ui/button'
import { WATCHLIST_QUERY_KEY, useWatchlist } from '@/shared/hooks/useWatchlist'

export function WatchButton({ ticker }: { ticker: string }) {
  const queryClient = useQueryClient()
  const { data: watchlist } = useWatchlist()
  const isWatched = watchlist?.includes(ticker) ?? false
  const toggle = useMutation({
    mutationFn: () => (isWatched ? removeFromWatchlist(ticker) : addToWatchlist(ticker)),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: WATCHLIST_QUERY_KEY }),
    onError: () => window.alert('Nie udało się zmienić listy obserwowanych spółek. Spróbuj ponownie.'),
  })

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={isWatched ? `Przestań obserwować ${ticker}` : `Obserwuj ${ticker}`}
      aria-pressed={isWatched}
      disabled={!watchlist || toggle.isPending}
      onClick={(event) => {
        event.stopPropagation()
        toggle.mutate()
      }}
    >
      <Star className={cn(isWatched && 'fill-warning text-warning')} />
    </Button>
  )
}
