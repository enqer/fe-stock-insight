import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { PageHeader } from '@/shared/components/PageHeader'
import { DataTable } from '@/shared/components/data-table'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/shared/components/ui/tabs'
import { paths } from '@/shared/config/paths'
import { formatDateLong, formatUpToTwoDecimals } from '@/shared/lib/format'
import { BacktestCaveats } from '../components/BacktestCaveats'
import { BacktestChart, type ValueScale } from '../components/BacktestChart'
import { BacktestStats } from '../components/BacktestStats'
import { DrawdownChart } from '../components/DrawdownChart'
import { YearlyReturnsChart } from '../components/YearlyReturnsChart'
import { tradeColumns, type TradeRow } from '../components/tradeColumns'
import { useBacktest } from '../hooks/useBacktest'
import { drawdowns, indexedCurves, yearlyReturns } from '../utils/backtestSeries'

const VALUE_SCALE_LABEL: Record<ValueScale, string> = { log: 'Logarytmiczna', linear: 'Liniowa' }

export function BacktestPage() {
  const navigate = useNavigate()
  const { data: backtest, isPending, isError } = useBacktest()
  const [valueScale, setValueScale] = useState<ValueScale>('log')
  const points = useMemo(
    () => (backtest ? indexedCurves(backtest.portfolioCurve, backtest.benchmarkCurve) : undefined),
    [backtest],
  )
  const period =
    points && points.length > 0
      ? `${formatDateLong(points[0].date)} – ${formatDateLong(points.at(-1)!.date)}`
      : undefined
  const trades: TradeRow[] | undefined = backtest?.trades.map((x, i) => ({ ...x, id: String(i) }))
  const riskFreeRate = backtest?.riskFreeRate
  const riskFreeRateDescription = riskFreeRate
    ? ` · stopa wolna od ryzyka: ${riskFreeRate.name ?? riskFreeRate.code}, obecnie ${formatUpToTwoDecimals(riskFreeRate.value)}% (odczyt z ${formatDateLong(riskFreeRate.period)})`
    : ''
  const failureMessage = isError && !backtest && (
    <p className="text-sm text-destructive">Nie udało się policzyć backtestu.</p>
  )

  return (
    <>
      <PageHeader
        title="Backtest"
        description={`Portfel modelowy wobec benchmarku równoważonego · decyzje 15 II, V, VIII i XI${riskFreeRateDescription}`}
      />
      {isPending && <Skeleton className="mb-4 h-[132px] rounded-lg" />}
      {backtest && <BacktestStats backtest={backtest} />}
      <BacktestCaveats />
      <Card className="mb-4">
        <CardHeader>
          <CardTitle>Wartość portfela</CardTitle>
          <CardDescription>{period ? `100 = start · ${period}` : 'Symulacja na danych z bazy'}</CardDescription>
          <CardAction>
            <Tabs value={valueScale} onValueChange={(next) => setValueScale(next as ValueScale)}>
              <TabsList aria-label="Skala osi wartości" className="rounded-md">
                {(Object.keys(VALUE_SCALE_LABEL) as ValueScale[]).map((x) => (
                  <TabsTrigger key={x} value={x} className="rounded-sm px-2.5 text-xs">
                    {VALUE_SCALE_LABEL[x]}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </CardAction>
        </CardHeader>
        <CardContent>
          {isPending && <Skeleton className="h-[372px] rounded-lg" />}
          {failureMessage}
          {points && <BacktestChart points={points} scale={valueScale} />}
        </CardContent>
      </Card>
      <div className="mb-4 grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Obsunięcie od szczytu</CardTitle>
            <CardDescription>Spadek wartości od najwyższego dotąd poziomu, na datach decyzji</CardDescription>
          </CardHeader>
          <CardContent>
            {isPending && <Skeleton className="h-[260px] rounded-lg" />}
            {failureMessage}
            {points && <DrawdownChart points={drawdowns(points)} />}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Zwrot w kolejnych latach</CardTitle>
            <CardDescription>
              Od ostatniej decyzji poprzedniego roku do ostatniej decyzji danego roku; pierwszy rok od startu symulacji
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isPending && <Skeleton className="h-[260px] rounded-lg" />}
            {failureMessage}
            {points && <YearlyReturnsChart returns={yearlyReturns(points)} />}
          </CardContent>
        </Card>
      </div>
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
