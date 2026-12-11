export type ScreenerCompany = {
  ticker: string
  name: string
  macroSector: string | null
  sector: string | null
  close: number | null
  marketCap: number | null
  priceToEarnings: number | null
  priceToBook: number | null
  priceToSales: number | null
  enterpriseValueToEbitda: number | null
  dividendYield: number | null
  returnOnEquity: number | null
  netMargin: number | null
  revenueGrowth: number | null
  netProfitGrowth: number | null
}

export type GateReason =
  | 'Passed'
  | 'NoWacc'
  | 'Direction'
  | 'RoicNotAboveWacc'
  | 'RoiicBelowWacc'
  | 'Dilution'
  | 'EarningsAnomaly'
  | 'OutsideUniverse'

export type ScreenerVerdict = {
  ticker: string
  gateReason: GateReason
}
