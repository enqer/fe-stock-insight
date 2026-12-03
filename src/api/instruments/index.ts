import { get } from '../client'
import type {
  Company,
  Instrument,
  InstrumentValuation,
  PricePoint,
  QuarterlyStatement,
  ValuationMultiple,
} from './models'

export function fetchCompanies(signal?: AbortSignal) {
  return get<Company[]>('/companies', signal)
}

const instrumentPath = (ticker: string) => `/instruments/${encodeURIComponent(ticker)}`

export function fetchInstrument(ticker: string, signal?: AbortSignal) {
  return get<Instrument>(instrumentPath(ticker), signal)
}

export function fetchInstrumentPrices(ticker: string, signal?: AbortSignal) {
  return get<PricePoint[]>(`${instrumentPath(ticker)}/prices`, signal)
}

export function fetchInstrumentStatements(ticker: string, signal?: AbortSignal) {
  return get<QuarterlyStatement[]>(`${instrumentPath(ticker)}/statements`, signal)
}

export function fetchInstrumentValuation(
  ticker: string,
  multiple: ValuationMultiple | undefined,
  signal?: AbortSignal,
) {
  const query = multiple ? `?multiple=${multiple}` : ''
  return get<InstrumentValuation>(`${instrumentPath(ticker)}/valuation${query}`, signal)
}
