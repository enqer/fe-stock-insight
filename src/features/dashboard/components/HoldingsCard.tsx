import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { Delta } from '@/shared/components/Delta'
import { buttonVariants } from '@/shared/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table'
import { paths } from '@/shared/config/paths'
import { formatNumber, formatPln } from '@/shared/lib/format'
import { changePercent } from '@/shared/lib/changePercent'
import type { Holding } from '../types/dashboard.types'
import { SignalBadge } from './SignalBadge'
import { TickerMark } from './TickerMark'

const headClass = 'h-auto px-3 py-2 align-bottom text-xs font-medium text-muted-foreground'
const cellClass = 'px-3 py-2.5'

const positionValueOf = (holding: Holding) => holding.quantity * holding.price

export function HoldingsCard({ holdings }: { holdings: Holding[] }) {
  const totalValue = holdings.reduce((sum, x) => sum + positionValueOf(x), 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Twoje pozycje</CardTitle>
        <CardDescription>Portfel główny + IKE + IKZE</CardDescription>
        <CardAction>
          <Link to={paths.portfolios.root} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
            Wszystkie
            <ArrowRight />
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2">
        <Table className="text-[13px] leading-[18px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className={headClass}>Spółka</TableHead>
              <TableHead className={`${headClass} text-right`}>Ilość</TableHead>
              <TableHead className={`${headClass} text-right`}>Kurs</TableHead>
              <TableHead className={`${headClass} text-right`}>Dziś</TableHead>
              <TableHead className={`${headClass} text-right`}>Wartość</TableHead>
              <TableHead className={`${headClass} text-right`}>Wynik</TableHead>
              <TableHead className={headClass}>Sygnał</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {holdings.map((x) => {
              const positionValue = positionValueOf(x)
              const shareOfPortfolioPercent = (positionValue / totalValue) * 100
              return (
                <TableRow key={x.ticker} className="hover:bg-muted">
                  <TableCell className={cellClass}>
                    <TickerMark ticker={x.ticker} title={x.ticker} subtitle={x.name} />
                  </TableCell>
                  <TableCell className={`${cellClass} text-right tabular-nums`}>
                    {formatNumber(x.quantity, 0)}
                  </TableCell>
                  <TableCell className={`${cellClass} text-right tabular-nums`}>{formatNumber(x.price)}</TableCell>
                  <TableCell className={`${cellClass} text-right`}>
                    <Delta value={x.dayChangePercent} />
                  </TableCell>
                  <TableCell className={`${cellClass} text-right tabular-nums`}>
                    {formatPln(positionValue)}
                    <div className="text-[11px] leading-[14px] text-muted-foreground">
                      {formatNumber(shareOfPortfolioPercent, 1)}% portfela
                    </div>
                  </TableCell>
                  <TableCell className={`${cellClass} text-right`}>
                    <Delta value={changePercent(x.averageCost, x.price)} />
                  </TableCell>
                  <TableCell className={cellClass}>
                    <SignalBadge signal={x.signal} />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
