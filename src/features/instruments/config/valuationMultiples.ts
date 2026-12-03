import type { ValuationMultiple, ValuationPoint } from '@/api/instruments/models'
import { formatNumber } from '@/shared/lib/format'

type PointWithValue = ValuationPoint & { value: number }

export const hasValue = (point: ValuationPoint): point is PointWithValue => point.value !== null

export const VALUATION_MULTIPLE_LABEL: Record<ValuationMultiple, string> = {
  PriceToEarnings: 'C/Z',
  PriceToBook: 'C/WK',
  PriceToSales: 'C/P',
  EnterpriseValueToEbitda: 'EV/EBITDA',
  EnterpriseValueToEbit: 'EV/EBIT',
  EnterpriseValueToSales: 'EV/P',
  PriceToOperatingCashFlow: 'C/CF',
  DividendYield: 'Stopa dywidendy',
}

export function formatMultipleValue(multiple: ValuationMultiple, value: number) {
  if (multiple === 'DividendYield') return `${formatNumber(value, 2)}%`
  return formatNumber(value, 2)
}
