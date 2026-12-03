import {
  Bell,
  Briefcase,
  Building2,
  CreditCard,
  HelpCircle,
  Landmark,
  LayoutDashboard,
  Settings,
  Target,
  User,
  type LucideIcon,
} from 'lucide-react'

import { PORTFOLIOS } from '@/shared/mocks/portfolios'
import { paths } from './paths'

type NavLink = {
  title: string
  path: string
}

export type NavItem = NavLink & {
  icon: LucideIcon
  count?: string
  children?: NavLink[]
}

type NavGroup = {
  label: string
  items: NavItem[]
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Przegląd',
    items: [{ title: 'Dashboard', path: paths.dashboard, icon: LayoutDashboard }],
  },
  {
    label: 'Inwestycje',
    items: [
      {
        title: 'Spółki',
        path: paths.instruments.root,
        icon: Building2,
        children: [
          { title: 'Lista spółek', path: paths.instruments.list },
          { title: 'Obserwowane', path: paths.instruments.watchlist },
          { title: 'Screener', path: paths.instruments.screener },
          { title: 'Kalendarz wyników', path: paths.instruments.earningsCalendar },
        ],
      },
      {
        title: 'Portfele',
        path: paths.portfolios.root,
        icon: Briefcase,
        count: String(PORTFOLIOS.length),
        children: [
          ...PORTFOLIOS.map((x) => ({ title: x.name, path: paths.portfolios.detail(x.id) })),
          { title: '+ Nowy portfel', path: paths.portfolios.create },
        ],
      },
      {
        title: 'Portfel modelowy',
        path: paths.modelPortfolio.root,
        icon: Target,
        children: [
          { title: 'Skład i wagi', path: paths.modelPortfolio.composition },
          { title: 'Sygnały', path: paths.modelPortfolio.signals },
          { title: 'Historia rebalansów', path: paths.modelPortfolio.rebalances },
          { title: 'Backtest', path: paths.modelPortfolio.backtest },
          { title: 'Metodyka', path: paths.modelPortfolio.methodology },
        ],
      },
      {
        title: 'Wskaźniki i makro',
        path: paths.macro.root,
        icon: Landmark,
        children: [
          { title: 'Gospodarka', path: paths.macro.economy },
          { title: 'Waluty', path: paths.macro.currencies },
          { title: 'Surowce', path: paths.macro.commodities },
        ],
      },
    ],
  },
]

export const HELP_ITEM: NavItem = { title: 'Pomoc i metodyka', path: paths.help, icon: HelpCircle }

export const ACCOUNT_ITEMS: NavItem[] = [
  { title: 'Profil', path: paths.account.profile, icon: User },
  { title: 'Ustawienia', path: paths.account.settings, icon: Settings },
  { title: 'Powiadomienia i alerty', path: paths.account.notifications, icon: Bell },
  { title: 'Subskrypcja', path: paths.account.subscription, icon: CreditCard },
]
