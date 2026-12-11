import type { ChartConfig } from '@/shared/components/ui/chart'

export const backtestChartConfig = {
  portfolio: { label: 'Portfel modelowy', color: 'var(--chart-1)' },
  benchmark: { label: 'Benchmark równoważony', color: 'var(--chart-2)' },
} satisfies ChartConfig
