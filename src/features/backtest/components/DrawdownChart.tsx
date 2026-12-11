import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from '@/shared/components/ui/chart'
import { ACTIVE_DOT, CHART_CLASS, CHART_MARGIN, TOOLTIP_CURSOR, X_AXIS, Y_AXIS } from '@/shared/lib/chart'
import { dateAxis } from '@/shared/lib/dateAxis'
import { formatDateLong, formatNumber } from '@/shared/lib/format'
import { backtestChartConfig } from '../config/backtestChartConfig'
import type { DrawdownPoint } from '../utils/backtestSeries'
import { ComparisonTooltip } from './ComparisonTooltip'

const PERCENT = 100
const DOMAIN_PADDING = 1.1

const formatDrawdown = (share: number) => `${formatNumber(share * PERCENT, 1)}%`

function DrawdownTooltip({ active, payload }: { active?: boolean; payload?: { payload: DrawdownPoint }[] }) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null

  return (
    <ComparisonTooltip
      title={formatDateLong(point.date)}
      portfolio={formatDrawdown(point.portfolio)}
      benchmark={formatDrawdown(point.benchmark)}
    />
  )
}

export function DrawdownChart({ points }: { points: DrawdownPoint[] }) {
  const axis = dateAxis(points.map((x) => x.date))

  return (
    <ChartContainer config={backtestChartConfig} className={`${CHART_CLASS} h-[260px]`}>
      <AreaChart data={points} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" {...X_AXIS} ticks={axis.ticks} tickFormatter={axis.format} />
        <YAxis
          {...Y_AXIS}
          domain={[(lowest: number) => lowest * DOMAIN_PADDING, 0]}
          tickFormatter={(x: number) => `${formatNumber(x * PERCENT, 0)}%`}
        />
        <ChartTooltip cursor={TOOLTIP_CURSOR} content={<DrawdownTooltip />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Area
          dataKey="benchmark"
          type="linear"
          baseValue={0}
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
          baseValue={0}
          stroke="var(--color-portfolio)"
          strokeWidth={2}
          fill="var(--color-portfolio)"
          fillOpacity={0.16}
          isAnimationActive={false}
          activeDot={ACTIVE_DOT}
        />
      </AreaChart>
    </ChartContainer>
  )
}
