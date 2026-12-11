import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'

import type { AssessmentHistoryPoint } from '@/api/instruments/models'
import { ChartTooltipFrame } from '@/shared/components/ChartValueTooltip'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  type ChartConfig,
} from '@/shared/components/ui/chart'
import { GATE_REASON_LABEL } from '@/shared/config/gateReasons'
import { ACTIVE_DOT, CHART_CLASS, CHART_MARGIN, TOOLTIP_CURSOR, X_AXIS, Y_AXIS } from '@/shared/lib/chart'
import { dateAxis } from '@/shared/lib/dateAxis'
import { formatDateLong, formatNumber, orDash } from '@/shared/lib/format'

const PERCENT = 100
const LOWEST_SHOWN_PERCENT = -50
const HIGHEST_SHOWN_PERCENT = 100

const chartConfig = {
  roic: { label: 'ROIC', color: 'var(--chart-1)' },
  wacc: { label: 'WACC', color: 'var(--chart-2)' },
} satisfies ChartConfig

type AssessmentChartPoint = {
  date: string
  periodLabel: string
  roic: number | null
  wacc: number | null
  verdict: string
}

const formatPercent = (value: number) => `${formatNumber(value, 1)}%`

function AssessmentTooltip({ active, payload }: { active?: boolean; payload?: { payload: AssessmentChartPoint }[] }) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null

  return (
    <ChartTooltipFrame title={`${point.periodLabel} · ${formatDateLong(point.date)}`} className="min-w-48">
      <div className="mt-1 flex justify-between gap-3">
        <span>ROIC</span>
        <span className="tabular-nums">{orDash(point.roic, formatPercent)}</span>
      </div>
      <div className="mt-1 flex justify-between gap-3">
        <span>WACC</span>
        <span className="tabular-nums">{orDash(point.wacc, formatPercent)}</span>
      </div>
      <div className="mt-1 text-muted-foreground">{point.verdict}</div>
    </ChartTooltipFrame>
  )
}

export function AssessmentChart({ history }: { history: AssessmentHistoryPoint[] }) {
  const data: AssessmentChartPoint[] = history.map((x) => ({
    date: x.publicationDate,
    periodLabel: x.periodLabel,
    roic: x.roic === null ? null : x.roic * PERCENT,
    wacc: x.wacc === null ? null : x.wacc * PERCENT,
    verdict: GATE_REASON_LABEL[x.gateReason],
  }))
  const axis = dateAxis(data.map((x) => x.date))

  return (
    <ChartContainer config={chartConfig} className={`${CHART_CLASS} h-[280px]`}>
      <LineChart data={data} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" {...X_AXIS} ticks={axis.ticks} tickFormatter={axis.format} />
        <YAxis
          {...Y_AXIS}
          allowDataOverflow
          domain={[
            (lowest: number) => Math.max(Math.min(lowest, 0), LOWEST_SHOWN_PERCENT),
            (highest: number) => Math.min(highest, HIGHEST_SHOWN_PERCENT),
          ]}
          tickFormatter={(x: number) => `${formatNumber(x, 0)}%`}
        />
        <ChartTooltip cursor={TOOLTIP_CURSOR} content={<AssessmentTooltip />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          dataKey="roic"
          type="linear"
          stroke="var(--color-roic)"
          strokeWidth={2}
          dot={false}
          connectNulls={false}
          isAnimationActive={false}
          activeDot={ACTIVE_DOT}
        />
        <Line
          dataKey="wacc"
          type="linear"
          stroke="var(--color-wacc)"
          strokeWidth={1.5}
          strokeDasharray="4 3"
          dot={false}
          connectNulls={false}
          isAnimationActive={false}
          activeDot={ACTIVE_DOT}
        />
      </LineChart>
    </ChartContainer>
  )
}
