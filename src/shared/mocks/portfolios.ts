type PortfolioSummary = {
  id: string
  name: string
}

export const PORTFOLIOS: PortfolioSummary[] = [
  { id: 'main', name: 'Portfel główny' },
  { id: 'ike', name: 'IKE' },
  { id: 'ikze', name: 'IKZE' },
]

export const portfolioName = (id: string | undefined) => PORTFOLIOS.find((x) => x.id === id)?.name ?? 'Portfel'
