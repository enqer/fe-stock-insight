import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'

import type { MacroUnit, MacroValue } from '@/api/macro/models'
import { ChartValueTooltip } from '@/shared/components/ChartValueTooltip'
import { ChartContainer, ChartTooltip, type ChartConfig } from '@/shared/components/ui/chart'
import { ACTIVE_DOT, CHART_CLASS, CHART_MARGIN, TOOLTIP_CURSOR, X_AXIS, Y_AXIS } from '@/shared/lib/chart'
import { dateAxis } from '@/shared/lib/dateAxis'
import { formatMonthYear, formatUpToTwoDecimals } from '@/shared/lib/format'
import { formatMacroValue } from '@/shared/lib/formatMacroValue'

const chartConfig = { value: { label: 'Wartość', color: 'var(--chart-1)' } } satisfies ChartConfig

type MacroChartProps = {
  data: MacroValue[]
  unit: MacroUnit | null
}

export function MacroChart({ data, unit }: MacroChartProps) {
  const axis = dateAxis(data.map((x) => x.period))

  return (
    <ChartContainer config={chartConfig} className={`${CHART_CLASS} h-[300px]`}>
      <LineChart data={data} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="period" {...X_AXIS} ticks={axis.ticks} tickFormatter={axis.format} />
        <YAxis {...Y_AXIS} domain={['auto', 'auto']} tickFormatter={formatUpToTwoDecimals} />
        <ChartTooltip
          cursor={TOOLTIP_CURSOR}
          content={({ active, payload }) => {
            const point = payload?.[0]?.payload as MacroValue | undefined
            return active && point ? (
              <ChartValueTooltip title={formatMonthYear(point.period)} value={formatMacroValue(point.value, unit)} />
            ) : null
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
