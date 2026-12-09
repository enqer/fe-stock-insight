import { del, get, put } from '../client'

export function fetchWatchlist(signal?: AbortSignal) {
  return get<string[]>('/watchlist', signal)
}

export function addToWatchlist(ticker: string) {
  return put(`/watchlist/${ticker}`)
}

export function removeFromWatchlist(ticker: string) {
  return del(`/watchlist/${ticker}`)
}
