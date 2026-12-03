import type { DashboardData, ValuePoint } from '../types/dashboard.types'

const AS_OF = new Date(2026, 9, 20)
const TRADING_DAYS = 1260

function seededRandom(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

function randomWalk(length: number, start: number, drift: number, volatility: number, seed: number) {
  const random = seededRandom(seed)
  const values = [start]
  for (let i = 1; i < length; i++) {
    const shock = (random() + random() + random() - 1.5) / 1.5
    values.push(values[i - 1] * (1 + drift + volatility * shock))
  }
  return values
}

const isoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

function tradingDays(count: number, end: Date) {
  const days: string[] = []
  const day = new Date(end)
  while (days.length < count) {
    if (day.getDay() !== 0 && day.getDay() !== 6) days.unshift(isoDate(day))
    day.setDate(day.getDate() - 1)
  }
  return days
}

function buildHistory(): ValuePoint[] {
  const portfolioWalk = randomWalk(TRADING_DAYS, 120_000, 0.00056, 0.0105, 7)
  const benchmarkWalk = randomWalk(TRADING_DAYS, 120_000, 0.00038, 0.0098, 11)
  const portfolioScale = 248_431.2 / portfolioWalk[TRADING_DAYS - 1]
  const portfolio = portfolioWalk.map((x) => x * portfolioScale)
  const benchmarkScale = (portfolio[TRADING_DAYS - 253] * 1.094) / benchmarkWalk[TRADING_DAYS - 1]
  const dates = tradingDays(TRADING_DAYS, AS_OF)
  return dates.map((x, i) => ({ date: x, portfolio: portfolio[i], benchmark: benchmarkWalk[i] * benchmarkScale }))
}

export const DASHBOARD_MOCK: DashboardData = {
  kpi: {
    portfolioValue: 248_431.2,
    dayChangePercent: 1.24,
    dayChangeValue: 3_041.18,
    ytdReturnPercent: 12.84,
    benchmarkYtdPercent: 9.4,
    unrealizedProfitLoss: 31_208.4,
    unrealizedProfitLossPercent: 14.36,
    positionsCount: 6,
    volatilityPercent: 14.2,
    riskLevel: 'moderate',
    beta: 0.86,
    maxDrawdownPercent: -8.1,
  },
  history: buildHistory(),
  signals: [
    {
      ticker: 'PKO',
      name: 'PKO Bank Polski',
      signal: 'buy',
      confidence: 4,
      rationale: 'Momentum 3M w górnym decylu, C/Z 7,9 vs mediana sektora 9,4.',
    },
    {
      ticker: 'PKN',
      name: 'Orlen',
      signal: 'sell',
      confidence: 3,
      rationale: 'Spadające marże rafineryjne, pozycja przekracza limit 10% portfela.',
    },
    {
      ticker: 'KGH',
      name: 'KGHM',
      signal: 'buy',
      confidence: 3,
      rationale: 'Odbicie cen miedzi, słabszy PLN wspiera przychody eksportowe.',
    },
    {
      ticker: 'CDR',
      name: 'CD Projekt',
      signal: 'hold',
      confidence: 2,
      rationale: 'Wycena bliska wartości godziwej z modelu DCF.',
    },
  ],
  holdings: [
    {
      ticker: 'PKO',
      name: 'PKO Bank Polski',
      quantity: 620,
      price: 61.84,
      averageCost: 48.1,
      dayChangePercent: 1.42,
      signal: 'buy',
    },
    {
      ticker: 'CDR',
      name: 'CD Projekt',
      quantity: 140,
      price: 212.6,
      averageCost: 168.4,
      dayChangePercent: -0.86,
      signal: 'hold',
    },
    {
      ticker: 'KGH',
      name: 'KGHM Polska Miedź',
      quantity: 230,
      price: 158.35,
      averageCost: 142,
      dayChangePercent: 2.15,
      signal: 'buy',
    },
    {
      ticker: 'DNP',
      name: 'Dino Polska',
      quantity: 64,
      price: 412.2,
      averageCost: 389.5,
      dayChangePercent: 0.31,
      signal: 'hold',
    },
    {
      ticker: 'PKN',
      name: 'Orlen',
      quantity: 380,
      price: 63.12,
      averageCost: 66.8,
      dayChangePercent: -1.74,
      signal: 'sell',
    },
    {
      ticker: 'ETFSP500',
      name: 'ETF S&P 500 (PLN)',
      quantity: 210,
      price: 124.9,
      averageCost: 101.3,
      dayChangePercent: 0.42,
      signal: 'hold',
    },
  ],
  allocation: [
    { assetClass: 'equityPl', label: 'Akcje PL', weightPercent: 58, targetPercent: 50 },
    { assetClass: 'equityForeign', label: 'Akcje zagraniczne', weightPercent: 18, targetPercent: 25 },
    { assetClass: 'bonds', label: 'Obligacje', weightPercent: 14, targetPercent: 20 },
    { assetClass: 'cash', label: 'Gotówka', weightPercent: 10, targetPercent: 5 },
  ],
  macro: [
    {
      label: 'Stopa referencyjna NBP',
      value: 4,
      fractionDigits: 2,
      unit: '%',
      change: 0,
      changeUnit: 'pp',
      asOf: 'bez zmian',
    },
    {
      label: 'Inflacja CPI r/r',
      value: 2.9,
      fractionDigits: 1,
      unit: '%',
      change: -0.2,
      changeUnit: 'pp',
      asOf: 'wrz',
    },
    { label: 'EUR/PLN', value: 4.27, fractionDigits: 2, unit: '', change: -0.18, changeUnit: '%', asOf: 'dziś' },
    { label: 'WIG20', value: 2512, fractionDigits: 0, unit: '', change: 0.62, changeUnit: '%', asOf: 'dziś' },
  ],
}
