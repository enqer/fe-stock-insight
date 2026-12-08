import { useMemo, useState, type ReactNode } from 'react'

import { Delta } from '@/shared/components/Delta'
import { PriceChart } from '@/shared/components/PriceChart'
import { RangeTabs } from '@/shared/components/RangeTabs'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { useInstrumentPrices } from '@/shared/hooks/useInstrumentPrices'
import { changePercent } from '@/shared/lib/changePercent'
import { CHART_RANGES, pricesForChart, type ChartRange } from '@/shared/lib/chartRange'

type PriceCardProps = {
  ticker: string
  title: ReactNode
  description: string
  formatValue?: (value: number) => string
  formatAxisValue?: (value: number) => string
  className?: string
}

export function PriceCard({ ticker, title, description, formatValue, formatAxisValue, className }: PriceCardProps) {
  const [range, setRange] = useState<ChartRange>('1R')
  const { data: prices, isPending, isError } = useInstrumentPrices(ticker)
  const visiblePrices = useMemo(() => pricesForChart(prices ?? [], range), [prices, range])
  const firstPoint = visiblePrices[0]
  const lastPoint = visiblePrices.at(-1)
  const periodChangePercent = firstPoint && lastPoint ? changePercent(firstPoint.close, lastPoint.close) : undefined

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {description}
          {periodChangePercent !== undefined && (
            <>
              {' · zmiana w okresie '}
              <Delta value={periodChangePercent} />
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
        {visiblePrices.length > 0 && (
          <PriceChart data={visiblePrices} formatValue={formatValue} formatAxisValue={formatAxisValue} />
        )}
      </CardContent>
    </Card>
  )
}
