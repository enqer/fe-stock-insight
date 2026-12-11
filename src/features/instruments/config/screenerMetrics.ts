import type { GateReason, ScreenerCompany } from '@/api/screener/models'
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

export const GATE_REASON_LABEL: Record<GateReason, string> = {
  Passed: 'Przechodzi',
  NoWacc: 'Brak WACC',
  Direction: 'Kierunek < 2/3',
  RoicNotAboveWacc: 'ROIC ≤ WACC',
  RoiicBelowWacc: 'ROIIC < WACC',
  Dilution: 'Rozwodnienie',
  EarningsAnomaly: 'Anomalia zysku',
  OutsideUniverse: 'Poza uniwersum',
}

export const GATE_REASON_DESCRIPTION: Record<GateReason, string> = {
  Passed:
    'Spełnia wszystkie warunki bramki wejścia: jest koszt kapitału, kierunek co najmniej 2/3, ROIC powyżej WACC, ROIIC nie niższy niż WACC (przy za krótkiej historii pomijany), bez rozwodnienia i anomalii zysku.',
  NoWacc: 'Nie da się policzyć kosztu kapitału (WACC), więc nie ma progu, z którym porównać zwrot.',
  Direction:
    'Spełnione mniej niż 2 z 3 warunków (ostatnie 12 miesięcy wobec poprzednich 12): przychody rosną, marża na sprzedaży nie spada o więcej niż 0,5 pp, zysk netto rośnie co najmniej tak szybko jak przychody. Także brak danych albo strata rok wcześniej.',
  RoicNotAboveWacc: 'Zwrot z zainwestowanego kapitału (ROIC) nie przewyższa kosztu kapitału (WACC) albo brak ROIC.',
  RoiicBelowWacc:
    'Zwrot z przyrostu kapitału (ROIIC) niższy niż koszt kapitału: nowe inwestycje nie zarabiają na siebie.',
  Dilution: 'Liczba akcji wzrosła w ciągu roku o ponad 5%.',
  EarningsAnomaly: 'ROIC ponad 3 razy wyższy od znormalizowanego: zysk podbity jednorazowo.',
  OutsideUniverse: 'Spółka poza uniwersum modelu na tę datę.',
}

export const OUTSIDE_MODEL_DESCRIPTION =
  'Algorytm jej nie ocenia: firmy finansowe (banki, ubezpieczyciele, domy maklerskie, TFI, fundusze i wehikuły inwestycyjne, windykacja i faktoring) są poza zakresem modelu, a pozostałe odpadły przy kontroli danych: brak sprawozdań albo za krótka lub niespójna ich historia.'
