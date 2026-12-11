import { Navigate, createBrowserRouter, type Params } from 'react-router-dom'

import { paths } from '@/shared/config/paths'
import type { CrumbData, RouteHandle } from '@/shared/types/route'
import { AppLayout } from '@/shared/components/layout/AppLayout'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { RouteErrorPage } from './pages/RouteErrorPage'

const crumb = (value: RouteHandle['crumb']): RouteHandle => ({ crumb: value })
const placeholder = <PlaceholderPage />

const portfolioName = (params: Params, { portfolios }: CrumbData) =>
  portfolios.find((x) => x.id === params.portfolioId)?.name ?? 'Portfel'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <RouteErrorPage />,
    HydrateFallback: () => null,
    children: [
      {
        index: true,
        handle: crumb('Dashboard'),
        lazy: async () => ({ Component: (await import('@/features/dashboard')).DashboardPage }),
      },
      {
        path: paths.portfolios.root,
        handle: crumb('Portfele'),
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('@/features/portfolios')).PortfoliosPage }),
          },
          {
            path: paths.portfolios.create,
            handle: crumb('Nowy portfel'),
            lazy: async () => ({ Component: (await import('@/features/portfolios')).CreatePortfolioPage }),
          },
          {
            path: paths.portfolios.detail(':portfolioId'),
            handle: crumb(portfolioName),
            lazy: async () => ({ Component: (await import('@/features/portfolios')).PortfolioPage }),
          },
        ],
      },
      {
        path: paths.modelPortfolio.root,
        handle: crumb('Portfel modelowy'),
        children: [
          { index: true, element: <Navigate to={paths.modelPortfolio.composition} replace /> },
          { path: paths.modelPortfolio.composition, handle: crumb('Skład i wagi'), element: placeholder },
          { path: paths.modelPortfolio.signals, handle: crumb('Sygnały'), element: placeholder },
          { path: paths.modelPortfolio.rebalances, handle: crumb('Historia rebalansów'), element: placeholder },
          {
            path: paths.modelPortfolio.backtest,
            handle: crumb('Backtest'),
            lazy: async () => ({ Component: (await import('@/features/backtest')).BacktestPage }),
          },
          {
            path: paths.modelPortfolio.methodology,
            handle: crumb('Metodyka'),
            lazy: async () => ({ Component: (await import('@/features/modelPortfolio')).MethodologyPage }),
          },
        ],
      },
      {
        path: paths.instruments.root,
        handle: crumb('Spółki'),
        children: [
          { index: true, element: <Navigate to={paths.instruments.list} replace /> },
          {
            path: paths.instruments.list,
            handle: crumb('Lista spółek'),
            lazy: async () => ({ Component: (await import('@/features/instruments')).CompaniesPage }),
          },
          {
            path: paths.instruments.watchlist,
            handle: crumb('Obserwowane'),
            lazy: async () => ({ Component: (await import('@/features/instruments')).WatchlistPage }),
          },
          {
            path: paths.instruments.screener,
            handle: crumb('Screener'),
            lazy: async () => ({ Component: (await import('@/features/instruments')).ScreenerPage }),
          },
          { path: paths.instruments.earningsCalendar, handle: crumb('Kalendarz wyników'), element: placeholder },
          {
            path: paths.instruments.detail(':ticker'),
            handle: crumb((params) => (params.ticker ?? '').toUpperCase()),
            lazy: async () => ({ Component: (await import('@/features/instruments')).InstrumentPage }),
          },
        ],
      },
      {
        path: paths.macro.root,
        handle: crumb('Wskaźniki i makro'),
        children: [
          { index: true, element: <Navigate to={paths.macro.economy} replace /> },
          {
            path: paths.macro.economy,
            handle: crumb('Gospodarka'),
            lazy: async () => ({ Component: (await import('@/features/macro')).EconomyPage }),
          },
          {
            path: paths.macro.currencies,
            handle: crumb('Waluty'),
            lazy: async () => ({ Component: (await import('@/features/currencies')).CurrenciesPage }),
          },
          { path: paths.macro.commodities, handle: crumb('Surowce'), element: placeholder },
        ],
      },
      {
        path: paths.account.root,
        handle: crumb('Konto'),
        children: [
          { index: true, element: <Navigate to={paths.account.profile} replace /> },
          { path: paths.account.profile, handle: crumb('Profil'), element: placeholder },
          { path: paths.account.settings, handle: crumb('Ustawienia'), element: placeholder },
          { path: paths.account.notifications, handle: crumb('Powiadomienia i alerty'), element: placeholder },
          { path: paths.account.subscription, handle: crumb('Subskrypcja'), element: placeholder },
        ],
      },
      { path: '*', handle: crumb('Nie znaleziono'), element: <NotFoundPage /> },
    ],
  },
])
