import { get } from '../client'
import type { Currency } from './models'

export function fetchCurrencies(signal?: AbortSignal) {
  return get<Currency[]>('/currencies', signal)
}
