import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'

import type { ValuationMultiple, ValuationPoint } from '@/api/instruments/models'
import { ChartValueTooltip } from '@/shared/components/ChartValueTooltip'
import { ChartContainer, ChartTooltip, type ChartConfig } from '@/shared/components/ui/chart'
import { ACTIVE_DOT, CHART_CLASS, CHART_MARGIN, TOOLTIP_CURSOR, X_AXIS, Y_AXIS } from '@/shared/lib/chart'
import { dateAxis } from '@/shared/lib/dateAxis'
import { formatDateLong, formatUpToTwoDecimals } from '@/shared/lib/format'
import { formatMultipleValue } from '../config/valuationMultiples'

const chartConfig = { value: { label: 'Wskaźnik', color: 'var(--chart-1)' } } satisfies ChartConfig

type ValuationChartProps = {
  data: ValuationPoint[]
  multiple: ValuationMultiple
}

export function ValuationChart({ data, multiple }: ValuationChartProps) {
  const axis = dateAxis(data.map((x) => x.date))

  return (
    <ChartContainer config={chartConfig} className={`${CHART_CLASS} h-[340px]`}>
      <LineChart data={data} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" {...X_AXIS} ticks={axis.ticks} tickFormatter={axis.format} />
        <YAxis {...Y_AXIS} domain={['auto', 'auto']} tickFormatter={formatUpToTwoDecimals} />
        <ChartTooltip
          cursor={TOOLTIP_CURSOR}
          content={({ active, payload }) => {
            const point = payload?.[0]?.payload as ValuationPoint | undefined
            if (!active || !point || point.value === null) return null
            return (
              <ChartValueTooltip
                title={formatDateLong(point.date)}
                value={formatMultipleValue(multiple, point.value)}
              />
            )
          }}
        />
        <Line
          dataKey="value"
          type="linear"
          stroke="var(--color-value)"
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
          activeDot={ACTIVE_DOT}
        />
      </LineChart>
    </ChartContainer>
  )
}
