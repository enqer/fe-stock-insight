import { useId } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { AreaGradient } from '@/shared/components/AreaGradient'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from '@/shared/components/ui/chart'
import { ACTIVE_DOT, CHART_CLASS, CHART_MARGIN, TOOLTIP_CURSOR, X_AXIS, Y_AXIS, paddedDomain } from '@/shared/lib/chart'
import { dateAxis } from '@/shared/lib/dateAxis'
import { formatDateLong, formatNumber } from '@/shared/lib/format'
import { backtestChartConfig } from '../config/backtestChartConfig'
import { logScaleTicks, type IndexedPoint } from '../utils/backtestSeries'
import { ComparisonTooltip } from './ComparisonTooltip'

export type ValueScale = 'linear' | 'log'

const LOG_DOMAIN_PADDING = 1.1

function CurveTooltip({ active, payload }: { active?: boolean; payload?: { payload: IndexedPoint }[] }) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null

  return (
    <ComparisonTooltip
      title={formatDateLong(point.date)}
      portfolio={formatNumber(point.portfolio, 1)}
      benchmark={formatNumber(point.benchmark, 1)}
    >
      <div className="mt-1 flex items-center justify-between gap-3 text-muted-foreground">
        <span>Pozycje</span>
        <span className="tabular-nums">{point.positionCount}</span>
      </div>
    </ComparisonTooltip>
  )
}

type BacktestChartProps = {
  points: IndexedPoint[]
  scale: ValueScale
}

export function BacktestChart({ points, scale }: BacktestChartProps) {
  const gradientId = `fill-backtest-${useId().replace(/:/g, '')}`
  const axis = dateAxis(points.map((x) => x.date))
  const values = points.flatMap((x) => [x.portfolio, x.benchmark])
  const logDomain: [number, number] = [
    Math.min(...values) / LOG_DOMAIN_PADDING,
    Math.max(...values) * LOG_DOMAIN_PADDING,
  ]
  const isLog = scale === 'log'

  return (
    <ChartContainer config={backtestChartConfig} className={`${CHART_CLASS} h-[372px]`}>
      <AreaChart data={points} margin={CHART_MARGIN}>
        <AreaGradient id={gradientId} color="var(--color-portfolio)" />
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" {...X_AXIS} ticks={axis.ticks} tickFormatter={axis.format} />
        <YAxis
          {...Y_AXIS}
          scale={isLog ? 'log' : 'auto'}
          domain={isLog ? logDomain : paddedDomain}
          ticks={isLog ? logScaleTicks(logDomain) : undefined}
          tickFormatter={(x: number) => formatNumber(x, 0)}
        />
        <ChartTooltip cursor={TOOLTIP_CURSOR} content={<CurveTooltip />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Area
          dataKey="benchmark"
          type="linear"
          stroke="var(--color-benchmark)"
          strokeWidth={1.5}
          strokeDasharray="4 3"
          fill="none"
          isAnimationActive={false}
          activeDot={ACTIVE_DOT}
        />
        <Area
          dataKey="portfolio"
          type="linear"
          stroke="var(--color-portfolio)"
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          isAnimationActive={false}
          activeDot={ACTIVE_DOT}
        />
      </AreaChart>
    </ChartContainer>
  )
}
