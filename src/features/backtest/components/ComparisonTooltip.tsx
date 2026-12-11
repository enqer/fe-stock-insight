import type { ReactNode } from 'react'

import { ChartTooltipFrame } from '@/shared/components/ChartValueTooltip'

type ComparisonTooltipProps = {
  title: string
  portfolio: string
  benchmark: string
  children?: ReactNode
}

export function ComparisonTooltip({ title, portfolio, benchmark, children }: ComparisonTooltipProps) {
  return (
    <ChartTooltipFrame title={title} className="min-w-48">
      <SeriesRow colorClass="bg-(--color-portfolio)" label="Portfel" value={portfolio} />
      <SeriesRow colorClass="bg-(--color-benchmark)" label="Benchmark" value={benchmark} />
      {children}
    </ChartTooltipFrame>
  )
}

function SeriesRow({ colorClass, label, value }: { colorClass: string; label: string; value: string }) {
  return (
    <div className="mt-1 flex items-center justify-between gap-3">
      <span className="inline-flex items-center gap-1.5">
        <i className={`size-2 rounded-full ${colorClass}`} />
        {label}
      </span>
      <span className="tabular-nums">{value}</span>
    </div>
  )
}
