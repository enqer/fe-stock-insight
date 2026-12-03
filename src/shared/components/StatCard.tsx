import type { ReactNode } from 'react'

import { Card } from '@/shared/components/ui/card'
import { Delta } from '@/shared/components/Delta'
import { Sparkline } from '@/shared/components/Sparkline'

type StatCardProps = {
  label: string
  value: ReactNode
  delta?: number
  deltaSuffix?: string
  hint?: ReactNode
  sparkline?: number[]
  badge?: ReactNode
}

export function StatCard({ label, value, delta, deltaSuffix, hint, sparkline, badge }: StatCardProps) {
  return (
    <Card className="gap-2 px-5">
      <div className="flex items-center justify-between text-xs font-medium tracking-[0.01em] text-muted-foreground uppercase">
        <span>{label}</span>
        {badge}
      </div>
      <div className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] tabular-nums">{value}</div>
      <div className="flex items-center justify-between gap-2 text-[13px] leading-[18px] text-muted-foreground">
        <div className="flex flex-wrap items-center gap-2">
          {delta !== undefined && <Delta value={delta} suffix={deltaSuffix} pill />}
          {hint && <span>{hint}</span>}
        </div>
        {sparkline && <Sparkline data={sparkline} />}
      </div>
    </Card>
  )
}
