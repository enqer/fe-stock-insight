import { useId } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { AreaGradient } from '@/shared/components/AreaGradient'
import { ChartTooltipFrame } from '@/shared/components/ChartValueTooltip'
import { Delta } from '@/shared/components/Delta'
import { ChartContainer, ChartTooltip, type ChartConfig } from '@/shared/components/ui/chart'
import { ACTIVE_DOT, CHART_CLASS, CHART_MARGIN, TOOLTIP_CURSOR, X_AXIS, Y_AXIS, paddedDomain } from '@/shared/lib/chart'
import { dateAxis } from '@/shared/lib/dateAxis'
import { formatDateLong, formatNumber } from '@/shared/lib/format'
import { changePercent } from '@/shared/lib/changePercent'
import type { ValuePoint } from '../types/dashboard.types'

const chartConfig = {
  portfolio: { label: 'Twój portfel', color: 'var(--chart-1)' },
  benchmark: { label: 'WIG (benchmark)', color: 'var(--chart-2)' },
} satisfies ChartConfig

type ValueTooltipProps = {
  active?: boolean
  payload?: { payload: ValuePoint }[]
  startPoint: ValuePoint
}

function ValueTooltip({ active, payload, startPoint }: ValueTooltipProps) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null

  return (
    <ChartTooltipFrame title={formatDateLong(point.date)} className="min-w-44">
      <div className="mt-1 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5">
          <i className="size-2 rounded-full bg-(--color-portfolio)" />
          Portfel
        </span>
        <span className="tabular-nums">
          {formatNumber(point.portfolio, 0)} <Delta value={changePercent(startPoint.portfolio, point.portfolio)} />
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5">
          <i className="size-2 rounded-full bg-(--color-benchmark)" />
          WIG
        </span>
        <Delta value={changePercent(startPoint.benchmark, point.benchmark)} />
      </div>
    </ChartTooltipFrame>
  )
}

export function PortfolioValueChart({ data }: { data: ValuePoint[] }) {
  const gradientId = `fill-portfolio-${useId().replace(/:/g, '')}`
  const axis = dateAxis(data.map((x) => x.date))

  return (
    <ChartContainer config={chartConfig} className={`${CHART_CLASS} h-[372px]`}>
      <AreaChart data={data} margin={CHART_MARGIN}>
        <AreaGradient id={gradientId} color="var(--color-portfolio)" />
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" {...X_AXIS} ticks={axis.ticks} tickFormatter={axis.format} />
        <YAxis {...Y_AXIS} domain={paddedDomain} tickFormatter={(x: number) => `${formatNumber(x / 1000, 0)} tys.`} />
        <ChartTooltip cursor={TOOLTIP_CURSOR} content={<ValueTooltip startPoint={data[0]} />} />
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
