import { TriangleAlert } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { formatNumber } from '@/shared/lib/format'
import type { AllocationSlice, AssetClass } from '../types/dashboard.types'

const ASSET_COLOR: Record<AssetClass, string> = {
  equityPl: 'bg-chart-1',
  equityForeign: 'bg-chart-3',
  bonds: 'bg-chart-5',
  cash: 'bg-chart-4',
}

const REBALANCE_THRESHOLD_PERCENTAGE_POINTS = 5

function largestDriftBeyondThreshold(allocation: AllocationSlice[]) {
  return allocation
    .map((x) => ({ label: x.label, driftPercentagePoints: x.weightPercent - x.targetPercent }))
    .filter((x) => Math.abs(x.driftPercentagePoints) > REBALANCE_THRESHOLD_PERCENTAGE_POINTS)
    .sort((x, y) => Math.abs(y.driftPercentagePoints) - Math.abs(x.driftPercentagePoints))
    .at(0)
}

export function AllocationCard({ allocation }: { allocation: AllocationSlice[] }) {
  const largestDrift = largestDriftBeyondThreshold(allocation)
  const isAboveTarget = largestDrift !== undefined && largestDrift.driftPercentagePoints > 0

  return (
    <Card>
      <CardHeader>
        <CardTitle>Alokacja</CardTitle>
        <CardDescription>Bieżąca vs cel z portfela modelowego</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          role="img"
          aria-label={allocation.map((x) => `${x.label} ${x.weightPercent}%`).join(', ')}
          className="flex h-2.5 gap-0.5 overflow-hidden rounded-full"
        >
          {allocation.map((x) => (
            <span key={x.assetClass} className={ASSET_COLOR[x.assetClass]} style={{ width: `${x.weightPercent}%` }} />
          ))}
        </div>
        <ul className="mt-4 grid gap-2.5">
          {allocation.map((x) => (
            <li key={x.assetClass} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2 text-[13px]">
              <i className={`size-2 rounded-full ${ASSET_COLOR[x.assetClass]}`} />
              <span>{x.label}</span>
              <span className="text-xs text-muted-foreground tabular-nums" title="Cel z portfela modelowego">
                cel {x.targetPercent}%
              </span>
              <b className="min-w-11 text-right font-medium tabular-nums">{formatNumber(x.weightPercent, 0)}%</b>
            </li>
          ))}
        </ul>
        {largestDrift && (
          <div className="mt-4 flex items-start gap-2 rounded-md bg-warning-soft p-3 text-xs text-warning">
            <TriangleAlert className="mt-px size-3.5 shrink-0" />
            <span>
              {largestDrift.label} {formatNumber(Math.abs(largestDrift.driftPercentagePoints), 0)}&nbsp;pp{' '}
              {isAboveTarget ? 'powyżej' : 'poniżej'} celu. System proponuje rebalans.
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
