import type { Backtest } from '@/api/backtest/models'
import { StatCard } from '@/shared/components/StatCard'
import { formatNumber, formatSigned, orDash } from '@/shared/lib/format'

const PERCENT = 100

const formatPercent = (share: number) => `${formatNumber(share * PERCENT, 2)}%`
const formatDrawdown = (share: number) => formatSigned(share * PERCENT, '%', 1)
const formatMultiple = (multiple: number) => `${formatNumber(multiple, 1)}×`

export function BacktestStats({ backtest }: { backtest: Backtest }) {
  const portfolio = backtest.portfolioStatistics
  const benchmark = backtest.benchmarkStatistics
  const quarters = backtest.benchmarkCurve.length - 1
  const cagrAdvantage =
    portfolio.cagr !== null && benchmark.cagr !== null ? (portfolio.cagr - benchmark.cagr) * PERCENT : undefined

  return (
    <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Zwrot roczny (CAGR)"
        value={orDash(portfolio.cagr, formatPercent)}
        delta={cagrAdvantage}
        deltaSuffix=" pp"
        hint={`benchmark ${orDash(benchmark.cagr, formatPercent)}`}
      />
      <StatCard
        label="Maks. obsunięcie"
        value={formatDrawdown(portfolio.maxDrawdown)}
        hint={`benchmark ${formatDrawdown(benchmark.maxDrawdown)} · ${portfolio.badPeriods} z ${quarters} kwartałów poniżej −10%`}
      />
      <StatCard
        label="Wartość końcowa"
        value={formatMultiple(portfolio.endMultiple)}
        hint={`benchmark ${formatMultiple(benchmark.endMultiple)} · mediana ${formatNumber(portfolio.medianPositions, 0)} pozycji`}
      />
      <StatCard
        label="Kupna / sprzedaże"
        value={`${backtest.buys} / ${backtest.sells}`}
        hint={`${backtest.reentries} powrotów · obrót ${formatMultiple(backtest.turnover)} kapitału początkowego`}
      />
    </div>
  )
}
