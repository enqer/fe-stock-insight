import { del, get, patch, post } from '../client'
import type { CashFlow, Portfolio, PortfolioSummary, Trade } from './models'

export function fetchPortfolios(signal?: AbortSignal) {
  return get<PortfolioSummary[]>('/portfolios', signal)
}

export function fetchPortfolio(portfolioId: string, signal?: AbortSignal) {
  return get<Portfolio>(`/portfolios/${portfolioId}`, signal)
}

export function createPortfolio(name: string) {
  return post<{ id: string }>('/portfolios', { name })
}

export function renamePortfolio(portfolioId: string, name: string) {
  return patch(`/portfolios/${portfolioId}`, { name })
}

export function deletePortfolio(portfolioId: string) {
  return del(`/portfolios/${portfolioId}`)
}

export function addCashFlow(portfolioId: string, cashFlow: CashFlow) {
  return post(`/portfolios/${portfolioId}/cash-flows`, cashFlow)
}

export function addTrade(portfolioId: string, trade: Trade) {
  return post(`/portfolios/${portfolioId}/trades`, trade)
}

export function deleteTransaction(portfolioId: string, transactionId: string) {
  return del(`/portfolios/${portfolioId}/transactions/${transactionId}`)
}
