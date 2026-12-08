export type FinancialProfile = 'Standard' | 'Bank'

export type Company = {
  id: string
  ticker: string
  name: string
  macroSector: string | null
  sector: string | null
  close: number | null
  volume: number | null
  recentCloses: number[]
}

export type InstrumentKind = 'Stock' | 'Index' | 'Currency'

export type Instrument = {
  id: string
  ticker: string
  name: string
  isin: string | null
  kind: InstrumentKind
  financialProfile: FinancialProfile | null
  date: string | null
  close: number | null
  previousClose: number | null
  volume: number | null
}

export type PricePoint = {
  date: string
  close: number
  volume: number | null
}

export type QuarterlyStatement = {
  period: string
  publishedAt: string | null
  items: Partial<Record<string, number>>
}

export type ValuationMultiple =
  | 'PriceToEarnings'
  | 'PriceToBook'
  | 'PriceToSales'
  | 'EnterpriseValueToEbitda'
  | 'EnterpriseValueToEbit'
  | 'EnterpriseValueToSales'
  | 'PriceToOperatingCashFlow'
  | 'DividendYield'

export type ValuationPoint = {
  date: string
  value: number | null
}

export type InstrumentValuation = {
  multiple: ValuationMultiple | null
  availableMultiples: ValuationMultiple[]
  points: ValuationPoint[]
}
