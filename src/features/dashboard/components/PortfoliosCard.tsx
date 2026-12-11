import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'

import { Delta } from '@/shared/components/Delta'
import { buttonVariants } from '@/shared/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { paths } from '@/shared/config/paths'
import { formatPln, orDash } from '@/shared/lib/format'
import { usePortfoliosOverview } from '../hooks/usePortfoliosOverview'
import { countLabel } from '../utils/countLabel'

const PERCENT = 100
const POSITION_FORMS = { one: 'pozycja', few: 'pozycje', many: 'pozycji' }

export function PortfoliosCard() {
  const { portfolios, isError } = usePortfoliosOverview()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Twoje portfele</CardTitle>
        <CardAction>
          <Link to={paths.portfolios.create} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
            <Plus />
            Nowy
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        {!portfolios && !isError && <Skeleton className="h-20 rounded-lg" />}
        {!portfolios && isError && (
          <p className="text-sm text-destructive">Nie udało się wczytać portfeli. Odśwież stronę.</p>
        )}
        {portfolios?.length === 0 && (
          <p className="text-sm text-muted-foreground">Załóż portfel, żeby śledzić wartość i zysk swoich inwestycji.</p>
        )}
        {portfolios && portfolios.length > 0 && (
          <ul className="divide-y text-[13px]">
            {portfolios.map((x) => (
              <li key={x.id} className="py-2.5 first:pt-0 last:pb-0">
                <Link to={paths.portfolios.detail(x.id)} className="grid grid-cols-[1fr_auto] items-center gap-x-3">
                  <span className="truncate font-medium">{x.name}</span>
                  <span className="text-right tabular-nums">{orDash(x.value, formatPln)}</span>
                  <span className="text-xs text-muted-foreground">
                    {countLabel(x.positions.length, POSITION_FORMS)}
                  </span>
                  <span className="text-right">
                    {x.profit !== null && x.netDeposits > 0 && <Delta value={(x.profit / x.netDeposits) * PERCENT} />}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
