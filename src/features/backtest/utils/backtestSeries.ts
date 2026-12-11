import type { CurvePoint } from '@/api/backtest/models'

const START_VALUE = 100
const LOG_TICK_STEPS = [1, 2, 5]

export type IndexedPoint = {
  date: string
  portfolio: number
  benchmark: number
  positionCount: number
}

export type DrawdownPoint = {
  date: string
  portfolio: number
  benchmark: number
}

export type YearlyReturn = {
  year: string
  startDate: string
  endDate: string
  portfolio: number
  benchmark: number
}

const yearOf = (date: string) => date.slice(0, 4)

export function indexedCurves(portfolioCurve: CurvePoint[], benchmarkCurve: CurvePoint[]): IndexedPoint[] {
  const portfolioOnDate = new Map(portfolioCurve.map((x) => [x.date, x]))
  return benchmarkCurve.flatMap((x) => {
    const portfolio = portfolioOnDate.get(x.date)
    if (!portfolio) return []
    return [
      {
        date: x.date,
        portfolio: portfolio.value * START_VALUE,
        benchmark: x.value * START_VALUE,
        positionCount: portfolio.positionCount,
      },
    ]
  })
}

export function drawdowns(points: IndexedPoint[]): DrawdownPoint[] {
  const result: DrawdownPoint[] = []
  let portfolioPeak = 0
  let benchmarkPeak = 0
  for (const point of points) {
    portfolioPeak = Math.max(portfolioPeak, point.portfolio)
    benchmarkPeak = Math.max(benchmarkPeak, point.benchmark)
    result.push({
      date: point.date,
      portfolio: point.portfolio / portfolioPeak - 1,
      benchmark: point.benchmark / benchmarkPeak - 1,
    })
  }
  return result
}

export function yearlyReturns(points: IndexedPoint[]): YearlyReturn[] {
  const yearEnds = [...new Map(points.map((x) => [yearOf(x.date), x])).values()]
  return yearEnds.map((x, i) => {
    const start = i === 0 ? points[0] : yearEnds[i - 1]
    return {
      year: yearOf(x.date),
      startDate: start.date,
      endDate: x.date,
      portfolio: x.portfolio / start.portfolio - 1,
      benchmark: x.benchmark / start.benchmark - 1,
    }
  })
}

export function logScaleTicks([min, max]: readonly [number, number]): number[] {
  const ticks: number[] = []
  for (let power = Math.floor(Math.log10(min)); power <= Math.ceil(Math.log10(max)); power++) {
    for (const step of LOG_TICK_STEPS) {
      const tick = step * 10 ** power
      if (tick >= min && tick <= max) ticks.push(tick)
    }
  }
  return ticks
}
