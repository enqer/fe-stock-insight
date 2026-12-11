import type { GateReason } from '../screener/models'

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

export type AssessmentStatus = 'Assessed' | 'Bank' | 'Rejected' | 'NoDecisionYet'

export type RejectionStage = 'OutOfScope' | 'TooFewPeriodsInSource' | 'SeriesQuality' | 'TooFewDecisions'

export type ConditionStatus = 'Passed' | 'Failed' | 'Skipped'

export type AssessmentCondition = {
  reason: GateReason
  status: ConditionStatus
}

export type AssessedDecision = {
  periodLabel: string
  publicationDate: string
  gateReason: GateReason
  conditions: AssessmentCondition[]
  roic: number | null
  wacc: number | null
  headroom: number | null
  roiic: number | null
  normalisedRoic: number | null
  directionCriteriaMet: number | null
  dilution: number | null
  cashConversion: number | null
  leveredBeta: number | null
  isFallbackBeta: boolean
  riskFreeRate: number
}

export type AssessmentHistoryPoint = {
  publicationDate: string
  periodLabel: string
  roic: number | null
  wacc: number | null
  gateReason: GateReason
}

export type InstrumentAssessment = {
  status: AssessmentStatus
  rejectionStage: RejectionStage | null
  rejectionDetail: string | null
  latestDecision: AssessedDecision | null
  history: AssessmentHistoryPoint[]
}

export type InstrumentFundamentals = {
  priceDate: string | null
  marketCap: number | null
  priceToEarnings: number | null
  priceToBook: number | null
  dividendYield: number | null
  returnOnEquity: number | null
  latestReportPeriod: string | null
  latestReportPublishedOn: string | null
}
