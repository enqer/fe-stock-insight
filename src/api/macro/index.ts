import { get } from '../client'
import type { MacroIndicator, MacroValue } from './models'

export function fetchMacroIndicators(country: string, signal?: AbortSignal) {
  return get<MacroIndicator[]>(`/macro-indicators?country=${encodeURIComponent(country)}`, signal)
}

export function fetchMacroIndicatorValues(id: string, signal?: AbortSignal) {
  return get<MacroValue[]>(`/macro-indicators/${encodeURIComponent(id)}/values`, signal)
}
