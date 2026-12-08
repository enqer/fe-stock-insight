import { useMemo, useState } from 'react'

import type { ValuationMultiple } from '@/api/instruments/models'
import { RangeTabs } from '@/shared/components/RangeTabs'
import { CHART_RANGES, type ChartRange } from '@/shared/lib/chartRange'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { formatDateLong } from '@/shared/lib/format'
import { formatMultipleValue, hasValue, VALUATION_MULTIPLE_LABEL } from '../config/valuationMultiples'
import { useInstrumentValuation } from '../hooks/useInstrumentValuation'
import { valuationPointsForChart } from '../utils/valuationChartPoints'
import { ValuationChart } from './ValuationChart'

export function ValuationCard({ ticker }: { ticker: string }) {
  const [selectedMultiple, setSelectedMultiple] = useState<ValuationMultiple>()
  const [range, setRange] = useState<ChartRange>('1R')
  const { data: valuation, isPending, isError } = useInstrumentValuation(ticker, selectedMultiple)
  const visiblePoints = useMemo(() => valuationPointsForChart(valuation?.points ?? [], range), [valuation, range])
  const loadedMultiple = valuation?.multiple ?? undefined
  const latestValuedPoint = valuation?.points.findLast(hasValue)
  const hasValueInRange = visiblePoints.some(hasValue)
  const description =
    loadedMultiple && latestValuedPoint
      ? `${VALUATION_MULTIPLE_LABEL[loadedMultiple]} ${formatMultipleValue(loadedMultiple, latestValuedPoint.value)} · sesja ${formatDateLong(latestValuedPoint.date)}`
      : 'Kurs wobec ostatniego opublikowanego raportu'

  const selectMultiple = (next: ValuationMultiple | null) => {
    if (next) setSelectedMultiple(next)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wycena w czasie</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction className="flex flex-wrap items-center gap-2">
          <RangeTabs ranges={CHART_RANGES} value={range} onChange={setRange} />
          {valuation && loadedMultiple && (
            <Select value={selectedMultiple ?? loadedMultiple} onValueChange={selectMultiple}>
              <SelectTrigger className="w-44" aria-label="Wskaźnik wyceny">
                <SelectValue>{(current: ValuationMultiple) => VALUATION_MULTIPLE_LABEL[current]}</SelectValue>
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {valuation.availableMultiples.map((x) => (
                  <SelectItem key={x} value={x}>
                    {VALUATION_MULTIPLE_LABEL[x]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </CardAction>
      </CardHeader>
      <CardContent>
        {isPending && <Skeleton className="h-[340px] rounded-lg" />}
        {isError && !valuation && <p className="text-sm text-destructive">Nie udało się pobrać wyceny.</p>}
        {valuation && !latestValuedPoint && (
          <p className="text-sm text-muted-foreground">Brak danych do wyliczenia wskaźnika.</p>
        )}
        {latestValuedPoint && !hasValueInRange && (
          <p className="text-sm text-muted-foreground">Brak wartości w tym okresie.</p>
        )}
        {loadedMultiple && hasValueInRange && <ValuationChart data={visiblePoints} multiple={loadedMultiple} />}
      </CardContent>
    </Card>
  )
}
