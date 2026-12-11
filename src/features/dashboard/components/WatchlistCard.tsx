import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import type { Company } from '@/api/instruments/models'
import { Delta } from '@/shared/components/Delta'
import { GateVerdictLabel } from '@/shared/components/GateVerdictLabel'
import { buttonVariants } from '@/shared/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table'
import { paths } from '@/shared/config/paths'
import { useCompanies } from '@/shared/hooks/useCompanies'
import { useScreenerVerdicts } from '@/shared/hooks/useScreenerVerdicts'
import { useWatchlist } from '@/shared/hooks/useWatchlist'
import { changePercent } from '@/shared/lib/changePercent'
import { formatPrice, orDash } from '@/shared/lib/format'
import { TickerMark } from './TickerMark'

const headClass = 'h-auto px-3 py-2 align-bottom text-xs font-medium text-muted-foreground'
const cellClass = 'px-3 py-2.5'

function dayChangeOf(company: Company) {
  const [previous, latest] = company.recentCloses.slice(-2)
  return previous !== undefined && latest !== undefined ? changePercent(previous, latest) : undefined
}

export function WatchlistCard() {
  const { data: watchlist, isError: hasWatchlistFailed } = useWatchlist()
  const { data: companies, isError: haveCompaniesFailed } = useCompanies()
  const { data: verdicts } = useScreenerVerdicts()
  const watched = companies && watchlist && companies.filter((x) => watchlist.includes(x.ticker))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Obserwowane</CardTitle>
        <CardDescription>Kurs, zmiana z ostatniej sesji i dzisiejszy werdykt algorytmu</CardDescription>
        <CardAction>
          <Link to={paths.instruments.watchlist} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
            Wszystkie
            <ArrowRight />
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2">
        {!watched && !(hasWatchlistFailed || haveCompaniesFailed) && <Skeleton className="mx-3 h-40 rounded-lg" />}
        {!watched && (hasWatchlistFailed || haveCompaniesFailed) && (
          <p className="px-3 text-sm text-destructive">Nie udało się wczytać obserwowanych spółek. Odśwież stronę.</p>
        )}
        {watched?.length === 0 && (
          <p className="px-3 text-sm text-muted-foreground">
            Nie obserwujesz jeszcze żadnej spółki. Oznacz spółki gwiazdką na{' '}
            <Link to={paths.instruments.list} className="text-foreground underline underline-offset-2">
              liście spółek
            </Link>
            .
          </p>
        )}
        {watched && watched.length > 0 && (
          <Table className="text-[13px] leading-[18px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className={headClass}>Spółka</TableHead>
                <TableHead className={`${headClass} text-right`}>Kurs</TableHead>
                <TableHead className={`${headClass} text-right`}>Zmiana</TableHead>
                <TableHead className={headClass}>Bramka</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {watched.map((x) => {
                const dayChange = dayChangeOf(x)
                return (
                  <TableRow key={x.ticker} className="hover:bg-muted">
                    <TableCell className={cellClass}>
                      <Link to={paths.instruments.detail(x.ticker)} className="block rounded-sm">
                        <TickerMark ticker={x.ticker} title={x.ticker} subtitle={x.name} />
                      </Link>
                    </TableCell>
                    <TableCell className={`${cellClass} text-right tabular-nums`}>
                      {orDash(x.close, formatPrice)}
                    </TableCell>
                    <TableCell className={`${cellClass} text-right`}>
                      {dayChange === undefined ? '–' : <Delta value={dayChange} />}
                    </TableCell>
                    <TableCell className={cellClass}>
                      <GateVerdictLabel verdict={verdicts && (verdicts.find((y) => y.ticker === x.ticker) ?? null)} />
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
