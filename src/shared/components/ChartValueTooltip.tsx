import type { ReactNode } from 'react'

import { cn } from 'cn'

type ChartTooltipFrameProps = {
  title: string
  className?: string
  children: ReactNode
}

export function ChartTooltipFrame({ title, className, children }: ChartTooltipFrameProps) {
  return (
    <div
      className={cn(
        'rounded-md border bg-popover px-2.5 py-2 text-xs text-popover-foreground shadow-popover',
        className,
      )}
    >
      <div className="text-muted-foreground">{title}</div>
      {children}
    </div>
  )
}

export function ChartValueTooltip({ title, value }: { title: string; value: string }) {
  return (
    <ChartTooltipFrame title={title}>
      <div className="mt-1 font-medium tabular-nums">{value}</div>
    </ChartTooltipFrame>
  )
}
