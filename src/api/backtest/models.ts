export type PerformanceStatistics = {
  cagr: number | null
  maxDrawdown: number
  medianPeriodReturn: number
  badPeriods: number
  periods: number
  medianPositions: number
  endMultiple: number
}

export type CurvePoint = {
  date: string
  value: number
  positionCount: number
}

export type TradeSide = 'Buy' | 'Sell'

export type Trade = {
  date: string
  side: TradeSide
  ticker: string
  price: number
}

export type LatestRiskFreeRate = {
  code: string
  name: string | null
  period: string
  value: number
}

export type Backtest = {
  portfolioStatistics: PerformanceStatistics
  benchmarkStatistics: PerformanceStatistics
  portfolioCurve: CurvePoint[]
  benchmarkCurve: CurvePoint[]
  trades: Trade[]
  buys: number
  sells: number
  reentries: number
  turnover: number
  riskFreeRate: LatestRiskFreeRate
}
