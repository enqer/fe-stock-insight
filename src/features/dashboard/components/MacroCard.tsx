import { Delta } from '@/shared/components/Delta'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { formatNumber } from '@/shared/lib/format'
import type { MacroReading } from '../types/dashboard.types'

export function MacroCard({ readings }: { readings: MacroReading[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Makro</CardTitle>
        <CardDescription>Odczyty kluczowe dla portfela</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="divide-y text-[13px]">
          {readings.map((x) => (
            <div
              key={x.label}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <dt>
                {x.label}
                <div className="text-xs text-muted-foreground">{x.asOf}</div>
              </dt>
              <dd className="text-right tabular-nums">
                {formatNumber(x.value, x.fractionDigits)}
                {x.unit}
              </dd>
              <dd className="min-w-16 text-right">
                <Delta value={x.change} suffix={x.changeUnit === 'pp' ? ' pp' : '%'} />
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}
