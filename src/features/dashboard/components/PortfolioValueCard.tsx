import { useMemo, useState } from 'react'

import { Delta } from '@/shared/components/Delta'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { RangeTabs } from '@/shared/components/RangeTabs'
import { formatPln } from '@/shared/lib/format'
import { changePercent } from '@/shared/lib/changePercent'
import type { ValuePoint } from '../types/dashboard.types'
import { HISTORY_RANGES, sliceRebasedHistory, type HistoryRange } from '../utils/historyRange'
import { PortfolioValueChart } from './PortfolioValueChart'

export function PortfolioValueCard({ history }: { history: ValuePoint[] }) {
  const [range, setRange] = useState<HistoryRange>('1R')
  const visibleHistory = useMemo(() => sliceRebasedHistory(history, range), [history, range])
  const firstPoint = visibleHistory[0]
  const lastPoint = visibleHistory.at(-1)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wartość portfela</CardTitle>
        <CardDescription>Wszystkie portfele vs WIG, przeliczone do tej samej wartości startowej</CardDescription>
        <CardAction>
          <RangeTabs ranges={HISTORY_RANGES} value={range} onChange={setRange} />
        </CardAction>
      </CardHeader>
      {firstPoint && lastPoint && (
        <CardContent>
          <div className="mb-3 flex flex-wrap items-baseline gap-3">
            <span className="text-xl font-medium tabular-nums">{formatPln(lastPoint.portfolio)}</span>
            <Delta value={changePercent(firstPoint.portfolio, lastPoint.portfolio)} pill />
            <span className="text-xs text-muted-foreground">
              WIG <Delta value={changePercent(firstPoint.benchmark, lastPoint.benchmark)} />
            </span>
            <div className="ml-auto flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <i className="h-[3px] w-2.5 rounded-[1px] bg-chart-1" />
                Twój portfel
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-0.5 w-2.5 rounded-[1px] bg-chart-2" />
                WIG (benchmark)
              </span>
            </div>
          </div>
          <PortfolioValueChart data={visibleHistory} />
        </CardContent>
      )}
    </Card>
  )
}
