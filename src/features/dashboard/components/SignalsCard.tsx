import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { Badge } from '@/shared/components/ui/badge'
import { buttonVariants } from '@/shared/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { paths } from '@/shared/config/paths'
import { cn } from 'cn'
import type { SystemSignal } from '../types/dashboard.types'
import { SignalBadge } from './SignalBadge'
import { TickerMark } from './TickerMark'

export function SignalsCard({ signals }: { signals: SystemSignal[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sygnały systemu</CardTitle>
        <CardDescription>Nowe od wczoraj · na podstawie portfela modelowego</CardDescription>
        <CardAction>
          <Badge variant="outline">Nowe: {signals.length}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <ul className="divide-y">
          {signals.map((x) => (
            <li key={x.ticker} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 py-3 first:pt-0 last:pb-0">
              <TickerMark ticker={x.ticker} title={x.name} subtitle={`${x.ticker} · GPW`} />
              <SignalBadge signal={x.signal} confidence={x.confidence} className="self-center" />
              <p className="col-span-2 text-xs text-muted-foreground">{x.rationale}</p>
            </li>
          ))}
        </ul>
        <Link
          to={paths.modelPortfolio.signals}
          className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }), 'mt-auto w-full')}
        >
          Przejdź do portfela modelowego
          <ArrowRight />
        </Link>
      </CardContent>
    </Card>
  )
}
