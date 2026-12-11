import type { ScreenerCompany } from '@/api/screener/models'
import { formatPrice, type FractionDigits } from '@/shared/lib/format'

export type ScreenerMetric = keyof Pick<
  ScreenerCompany,
  | 'close'
  | 'marketCap'
  | 'priceToEarnings'
  | 'priceToBook'
  | 'priceToSales'
  | 'enterpriseValueToEbitda'
  | 'dividendYield'
  | 'returnOnEquity'
  | 'netMargin'
  | 'revenueGrowth'
  | 'netProfitGrowth'
>

export const SCREENER_GROUPS = ['valuation', 'results'] as const

export type ScreenerGroup = (typeof SCREENER_GROUPS)[number]

export const SCREENER_GROUP_LABEL: Record<ScreenerGroup, string> = {
  valuation: 'Wycena',
  results: 'Wyniki',
}

type ScreenerMetricDefinition = {
  key: ScreenerMetric
  label: string
  unit?: string
  group: ScreenerGroup
  fractionDigits?: FractionDigits
  format?: (value: number) => string
  displayDivisor?: number
  signed?: boolean
}

export const SCREENER_METRICS: ScreenerMetricDefinition[] = [
  { key: 'close', label: 'Kurs', unit: 'zł', group: 'valuation', format: formatPrice },
  {
    key: 'marketCap',
    label: 'Kapitalizacja',
    unit: 'mln zł',
    group: 'valuation',
    fractionDigits: 0,
    displayDivisor: 1_000_000,
  },
  { key: 'priceToEarnings', label: 'C/Z', group: 'valuation', fractionDigits: 2 },
  { key: 'priceToBook', label: 'C/WK', group: 'valuation', fractionDigits: 2 },
  { key: 'priceToSales', label: 'C/P', group: 'valuation', fractionDigits: 2 },
  { key: 'enterpriseValueToEbitda', label: 'EV/EBITDA', group: 'valuation', fractionDigits: 2 },
  { key: 'returnOnEquity', label: 'ROE', unit: '%', group: 'results', fractionDigits: 1 },
  { key: 'netMargin', label: 'Marża netto', unit: '%', group: 'results', fractionDigits: 1 },
  { key: 'revenueGrowth', label: 'Przychody r/r', unit: '%', group: 'results', fractionDigits: 1, signed: true },
  { key: 'netProfitGrowth', label: 'Zysk netto r/r', unit: '%', group: 'results', fractionDigits: 1, signed: true },
  { key: 'dividendYield', label: 'Stopa dywidendy', unit: '%', group: 'results', fractionDigits: 1 },
]
