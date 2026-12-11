import { Bar, BarChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from 'recharts'

import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from '@/shared/components/ui/chart'
import { CHART_CLASS, CHART_MARGIN, X_AXIS, Y_AXIS } from '@/shared/lib/chart'
import { formatDateLong, formatNumber, formatSigned } from '@/shared/lib/format'
import { backtestChartConfig } from '../config/backtestChartConfig'
import type { YearlyReturn } from '../utils/backtestSeries'
import { ComparisonTooltip } from './ComparisonTooltip'

const PERCENT = 100

const formatReturn = (share: number) => formatSigned(share * PERCENT, '%', 1)

function YearlyTooltip({ active, payload }: { active?: boolean; payload?: { payload: YearlyReturn }[] }) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null

  return (
    <ComparisonTooltip
      title={`${point.year} · ${formatDateLong(point.startDate)} – ${formatDateLong(point.endDate)}`}
      portfolio={formatReturn(point.portfolio)}
      benchmark={formatReturn(point.benchmark)}
    />
  )
}

export function YearlyReturnsChart({ returns }: { returns: YearlyReturn[] }) {
  return (
    <ChartContainer config={backtestChartConfig} className={`${CHART_CLASS} h-[260px]`}>
      <BarChart data={returns} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="year" {...X_AXIS} />
        <YAxis {...Y_AXIS} tickFormatter={(x: number) => `${formatNumber(x * PERCENT, 0)}%`} />
        <ChartTooltip content={<YearlyTooltip />} />
        <ChartLegend content={<ChartLegendContent />} />
        <ReferenceLine y={0} stroke="var(--border)" />
        <Bar dataKey="portfolio" fill="var(--color-portfolio)" radius={2} isAnimationActive={false} />
        <Bar dataKey="benchmark" fill="var(--color-benchmark)" radius={2} isAnimationActive={false} />
      </BarChart>
    </ChartContainer>
  )
}
