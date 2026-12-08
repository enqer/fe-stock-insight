import { useId } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import type { PricePoint } from '@/api/instruments/models'
import { AreaGradient } from '@/shared/components/AreaGradient'
import { ChartValueTooltip } from '@/shared/components/ChartValueTooltip'
import { ChartContainer, ChartTooltip, type ChartConfig } from '@/shared/components/ui/chart'
import { ACTIVE_DOT, CHART_CLASS, CHART_MARGIN, TOOLTIP_CURSOR, X_AXIS, Y_AXIS, paddedDomain } from '@/shared/lib/chart'
import { dateAxis } from '@/shared/lib/dateAxis'
import { formatDateLong, formatUpToTwoDecimals, formatPrice } from '@/shared/lib/format'

const chartConfig = { close: { label: 'Kurs', color: 'var(--chart-1)' } } satisfies ChartConfig

type PriceChartProps = {
  data: PricePoint[]
  formatValue?: (value: number) => string
  formatAxisValue?: (value: number) => string
}

export function PriceChart({
  data,
  formatValue = formatPrice,
  formatAxisValue = formatUpToTwoDecimals,
}: PriceChartProps) {
  const gradientId = `fill-price-${useId().replace(/:/g, '')}`
  const axis = dateAxis(data.map((x) => x.date))

  return (
    <ChartContainer config={chartConfig} className={`${CHART_CLASS} h-[340px]`}>
      <AreaChart data={data} margin={CHART_MARGIN}>
        <AreaGradient id={gradientId} color="var(--color-close)" />
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" {...X_AXIS} ticks={axis.ticks} tickFormatter={axis.format} />
        <YAxis {...Y_AXIS} domain={paddedDomain} tickFormatter={formatAxisValue} />
        <ChartTooltip
          cursor={TOOLTIP_CURSOR}
          content={({ active, payload }) => {
            const point = payload?.[0]?.payload as PricePoint | undefined
            return active && point ? (
              <ChartValueTooltip title={formatDateLong(point.date)} value={formatValue(point.close)} />
            ) : null
          }}
        />
        <Area
          dataKey="close"
          type="linear"
          stroke="var(--color-close)"
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          isAnimationActive={false}
          activeDot={ACTIVE_DOT}
        />
      </AreaChart>
    </ChartContainer>
  )
}
