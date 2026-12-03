import { get } from '../client'
import type { Backtest } from './models'

export function fetchBacktest(signal?: AbortSignal) {
  return get<Backtest>('/backtest', signal)
}
