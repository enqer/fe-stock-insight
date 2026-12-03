import { useMemo, useState } from 'react'

import { Delta } from '@/shared/components/Delta'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { RangeTabs } from '@/shared/components/RangeTabs'
import { changePercent } from '@/shared/lib/changePercent'
import { useInstrumentPrices } from '../hooks/useInstrumentPrices'
import { CHART_RANGES, pricesForChart, type ChartRange } from '../utils/chartRange'
import { PriceChart } from './PriceChart'

export function PriceCard({ ticker }: { ticker: string }) {
  const [range, setRange] = useState<ChartRange>('1R')
  const { data: prices, isPending, isError } = useInstrumentPrices(ticker)
  const visiblePrices = useMemo(() => pricesForChart(prices ?? [], range), [prices, range])
  const firstPoint = visiblePrices[0]
  const lastPoint = visiblePrices.at(-1)
  const periodChangePercent = firstPoint && lastPoint ? changePercent(firstPoint.close, lastPoint.close) : undefined

  return (
    <Card>
      <CardHeader>
        <CardTitle>Kurs</CardTitle>
        <CardDescription>
          {periodChangePercent === undefined ? (
            'Kursy dzienne zamknięcia'
          ) : (
            <>
              Zmiana w okresie <Delta value={periodChangePercent} />
            </>
          )}
        </CardDescription>
        <CardAction>
          <RangeTabs ranges={CHART_RANGES} value={range} onChange={setRange} />
        </CardAction>
      </CardHeader>
      <CardContent>
        {isPending && <Skeleton className="h-[340px] rounded-lg" />}
        {isError && !prices && <p className="text-sm text-destructive">Nie udało się pobrać kursów.</p>}
        {!isPending && !isError && visiblePrices.length === 0 && (
          <p className="text-sm text-muted-foreground">Brak kursów.</p>
        )}
        {visiblePrices.length > 0 && <PriceChart data={visiblePrices} />}
      </CardContent>
    </Card>
  )
}
