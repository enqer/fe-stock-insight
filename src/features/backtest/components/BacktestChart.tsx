import { useId } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import type { CurvePoint } from '@/api/backtest/models'
import { AreaGradient } from '@/shared/components/AreaGradient'
import { ChartTooltipFrame } from '@/shared/components/ChartValueTooltip'
import { ChartContainer, ChartTooltip, type ChartConfig } from '@/shared/components/ui/chart'
import { ACTIVE_DOT, CHART_CLASS, CHART_MARGIN, TOOLTIP_CURSOR, X_AXIS, Y_AXIS, paddedDomain } from '@/shared/lib/chart'
import { dateAxis } from '@/shared/lib/dateAxis'
import { formatDateLong, formatNumber } from '@/shared/lib/format'

const START_VALUE = 100

const chartConfig = {
  portfolio: { label: 'Portfel modelowy', color: 'var(--chart-1)' },
  benchmark: { label: 'Benchmark równoważony', color: 'var(--chart-2)' },
} satisfies ChartConfig

type BacktestChartPoint = {
  date: string
  portfolio: number
  benchmark: number
  positionCount: number
}

function chartPoints(portfolioCurve: CurvePoint[], benchmarkCurve: CurvePoint[]): BacktestChartPoint[] {
  const portfolioOnDate = new Map(portfolioCurve.map((x) => [x.date, x]))
  return benchmarkCurve.flatMap((x) => {
    const portfolio = portfolioOnDate.get(x.date)
    if (!portfolio) return []
    return [
      {
        date: x.date,
        portfolio: portfolio.value * START_VALUE,
        benchmark: x.value * START_VALUE,
        positionCount: portfolio.positionCount,
      },
    ]
  })
}

function CurveTooltip({ active, payload }: { active?: boolean; payload?: { payload: BacktestChartPoint }[] }) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null

  return (
    <ChartTooltipFrame title={formatDateLong(point.date)} className="min-w-48">
      <div className="mt-1 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5">
          <i className="size-2 rounded-full bg-(--color-portfolio)" />
          Portfel
        </span>
        <span className="tabular-nums">{formatNumber(point.portfolio, 1)}</span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5">
          <i className="size-2 rounded-full bg-(--color-benchmark)" />
          Benchmark
        </span>
        <span className="tabular-nums">{formatNumber(point.benchmark, 1)}</span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-3 text-muted-foreground">
        <span>Pozycje</span>
        <span className="tabular-nums">{point.positionCount}</span>
      </div>
    </ChartTooltipFrame>
  )
}

type BacktestChartProps = {
  portfolioCurve: CurvePoint[]
  benchmarkCurve: CurvePoint[]
}

export function BacktestChart({ portfolioCurve, benchmarkCurve }: BacktestChartProps) {
  const gradientId = `fill-backtest-${useId().replace(/:/g, '')}`
  const data = chartPoints(portfolioCurve, benchmarkCurve)
  const axis = dateAxis(data.map((x) => x.date))

  return (
    <ChartContainer config={chartConfig} className={`${CHART_CLASS} h-[372px]`}>
      <AreaChart data={data} margin={CHART_MARGIN}>
        <AreaGradient id={gradientId} color="var(--color-portfolio)" />
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" {...X_AXIS} ticks={axis.ticks} tickFormatter={axis.format} />
        <YAxis {...Y_AXIS} domain={paddedDomain} tickFormatter={(x: number) => formatNumber(x, 0)} />
        <ChartTooltip cursor={TOOLTIP_CURSOR} content={<CurveTooltip />} />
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
