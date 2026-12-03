import type { FractionDigits } from '@/shared/lib/format'

export type Signal = 'buy' | 'hold' | 'sell'

export type Confidence = 1 | 2 | 3 | 4 | 5

export type RiskLevel = 'low' | 'moderate' | 'high'

export type KpiSummary = {
  portfolioValue: number
  dayChangePercent: number
  dayChangeValue: number
  ytdReturnPercent: number
  benchmarkYtdPercent: number
  unrealizedProfitLoss: number
  unrealizedProfitLossPercent: number
  positionsCount: number
  volatilityPercent: number
  riskLevel: RiskLevel
  beta: number
  maxDrawdownPercent: number
}

export type ValuePoint = {
  date: string
  portfolio: number
  benchmark: number
}

export type SystemSignal = {
  ticker: string
  name: string
  signal: Signal
  confidence: Confidence
  rationale: string
}

export type Holding = {
  ticker: string
  name: string
  quantity: number
  price: number
  averageCost: number
  dayChangePercent: number
  signal: Signal
}

export type AssetClass = 'equityPl' | 'equityForeign' | 'bonds' | 'cash'

export type AllocationSlice = {
  assetClass: AssetClass
  label: string
  weightPercent: number
  targetPercent: number
}

export type MacroReading = {
  label: string
  value: number
  fractionDigits: FractionDigits
  unit: string
  change: number
  changeUnit: '%' | 'pp'
  asOf: string
}

export type DashboardData = {
  kpi: KpiSummary
  history: ValuePoint[]
  signals: SystemSignal[]
  holdings: Holding[]
  allocation: AllocationSlice[]
  macro: MacroReading[]
}
