import type { Params } from 'react-router-dom'

import type { PortfolioSummary } from '@/api/portfolios/models'

export type CrumbData = {
  portfolios: PortfolioSummary[]
}

export type RouteHandle = {
  crumb: string | ((params: Params, data: CrumbData) => string)
}
