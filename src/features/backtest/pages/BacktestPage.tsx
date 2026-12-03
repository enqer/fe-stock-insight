import { useNavigate } from 'react-router-dom'

import { PageHeader } from '@/shared/components/PageHeader'
import { DataTable } from '@/shared/components/data-table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { paths } from '@/shared/config/paths'
import { formatDateLong, formatUpToTwoDecimals } from '@/shared/lib/format'
import { BacktestChart } from '../components/BacktestChart'
import { BacktestStats } from '../components/BacktestStats'
import { tradeColumns, type TradeRow } from '../components/tradeColumns'
import { useBacktest } from '../hooks/useBacktest'

export function BacktestPage() {
  const navigate = useNavigate()
  const { data: backtest, isPending, isError } = useBacktest()
  const decisionDates = backtest?.benchmarkCurve.map((x) => x.date) ?? []
  const period =
    decisionDates.length > 0
      ? `${formatDateLong(decisionDates[0])} – ${formatDateLong(decisionDates.at(-1)!)}`
      : undefined
  const trades: TradeRow[] | undefined = backtest?.trades.map((x, i) => ({ ...x, id: String(i) }))
  const riskFreeRate = backtest?.riskFreeRate
  const riskFreeRateDescription = riskFreeRate
    ? ` · stopa wolna od ryzyka: ${riskFreeRate.name ?? riskFreeRate.code}, obecnie ${formatUpToTwoDecimals(riskFreeRate.value)}% (odczyt z ${formatDateLong(riskFreeRate.period)})`
    : ''

  return (
    <>
      <PageHeader
        title="Backtest"
        description={`Portfel modelowy wobec benchmarku równoważonego · decyzje 15 II, V, VIII i XI${riskFreeRateDescription}`}
      />
      {isPending && <Skeleton className="mb-4 h-[132px] rounded-lg" />}
      {backtest && <BacktestStats backtest={backtest} />}
      <Card className="mb-4">
        <CardHeader>
          <CardTitle>Wartość portfela</CardTitle>
          <CardDescription>{period ? `100 = start · ${period}` : 'Symulacja na danych z bazy'}</CardDescription>
        </CardHeader>
        <CardContent>
          {isPending && <Skeleton className="h-[372px] rounded-lg" />}
          {isError && !backtest && <p className="text-sm text-destructive">Nie udało się policzyć backtestu.</p>}
          {backtest && (
            <BacktestChart portfolioCurve={backtest.portfolioCurve} benchmarkCurve={backtest.benchmarkCurve} />
          )}
        </CardContent>
      </Card>
      <DataTable
        data={trades}
        columns={tradeColumns}
        isLoading={isPending}
        errorMessage={isError && !backtest ? 'Nie udało się pobrać transakcji.' : undefined}
        emptyMessage="Brak transakcji."
        searchPlaceholder="Szukaj po tickerze"
        initialSorting={[{ id: 'date', desc: true }]}
        onRowClick={(trade) => navigate(paths.instruments.detail(trade.ticker))}
      />
    </>
  )
}
