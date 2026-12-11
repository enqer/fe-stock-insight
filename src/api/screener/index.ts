import { get } from '../client'
import type { ScreenerCompany, ScreenerVerdict } from './models'

export function fetchScreener(signal?: AbortSignal) {
  return get<ScreenerCompany[]>('/screener', signal)
}

export function fetchScreenerVerdicts(signal?: AbortSignal) {
  return get<ScreenerVerdict[]>('/screener/verdicts', signal)
}
