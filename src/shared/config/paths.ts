export const paths = {
  dashboard: '/',
  instruments: {
    root: '/instruments',
    list: '/instruments/companies',
    watchlist: '/instruments/watchlist',
    screener: '/instruments/screener',
    earningsCalendar: '/instruments/calendar',
    detail: (ticker: string) => `/instruments/${ticker}`,
  },
  portfolios: {
    root: '/portfolios',
    create: '/portfolios/new',
    detail: (portfolioId: string) => `/portfolios/${portfolioId}`,
  },
  modelPortfolio: {
    root: '/model-portfolio',
    composition: '/model-portfolio/composition',
    signals: '/model-portfolio/signals',
    rebalances: '/model-portfolio/rebalances',
    backtest: '/model-portfolio/backtest',
    methodology: '/model-portfolio/methodology',
  },
  macro: {
    root: '/macro',
    economy: '/macro/economy',
    currencies: '/macro/currencies',
    commodities: '/macro/commodities',
  },
  help: '/help',
  account: {
    root: '/account',
    profile: '/account/profile',
    settings: '/account/settings',
    notifications: '/account/notifications',
    subscription: '/account/subscription',
  },
} as const
