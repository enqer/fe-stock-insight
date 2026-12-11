export type PortfolioSummary = {
  id: string
  name: string
}

export type PortfolioPosition = {
  instrumentId: string
  ticker: string
  name: string
  quantity: number
  cost: number
  priceDate: string | null
  close: number | null
  value: number | null
  profit: number | null
}

export type TransactionKind = 'Deposit' | 'Withdrawal' | 'Buy' | 'Sell'

export type PortfolioTransaction = {
  id: string
  date: string
  kind: TransactionKind
  ticker: string | null
  quantity: number | null
  price: number | null
  amount: number
  fee: number
}

export type Portfolio = {
  id: string
  name: string
  cash: number
  netDeposits: number
  value: number | null
  profit: number | null
  positions: PortfolioPosition[]
  transactions: PortfolioTransaction[]
}

export type CashFlowDirection = 'Deposit' | 'Withdrawal'

export type CashFlow = {
  direction: CashFlowDirection
  date: string
  amount: number
}

export type TradeSide = 'Buy' | 'Sell'

export type Trade = {
  side: TradeSide
  date: string
  ticker: string
  quantity: number
  price: number
  fee: number
}
