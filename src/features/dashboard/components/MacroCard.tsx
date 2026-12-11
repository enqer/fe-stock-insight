import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { Delta } from '@/shared/components/Delta'
import { buttonVariants } from '@/shared/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { paths } from '@/shared/config/paths'
import { useCurrencies } from '@/shared/hooks/useCurrencies'
import { useMacroIndicators } from '@/shared/hooks/useMacroIndicators'
import { changePercent } from '@/shared/lib/changePercent'
import { formatDateLong, formatMonthYear, formatRate } from '@/shared/lib/format'
import { formatMacroValue } from '@/shared/lib/formatMacroValue'

const POLAND = 'PL'
const INDICATOR_CODES = ['INRT', 'CPIY', 'GDPY', 'UNRT']
const CURRENCY_CODES = ['EUR', 'USD']

type Reading = {
  key: string
  label: string
  asOf: string
  value: string
  change: number | undefined
  changeSuffix: string
}

export function MacroCard() {
  const { data: indicators, isError: haveIndicatorsFailed } = useMacroIndicators(POLAND)
  const { data: currencies, isError: haveCurrenciesFailed } = useCurrencies()

  const indicatorReadings: Reading[] = INDICATOR_CODES.flatMap((code) => {
    const indicator = indicators?.find((x) => x.code === code)
    if (!indicator || indicator.value === null || indicator.period === null) return []
    return [
      {
        key: code,
        label: indicator.name ?? code,
        asOf: formatMonthYear(indicator.period),
        value: formatMacroValue(indicator.value, indicator.unit),
        change: indicator.previousValue === null ? undefined : indicator.value - indicator.previousValue,
        changeSuffix: ' pp',
      },
    ]
  })
  const currencyReadings: Reading[] = CURRENCY_CODES.flatMap((code) => {
    const currency = currencies?.find((x) => x.code === code)
    if (!currency || currency.rate === null || currency.date === null) return []
    return [
      {
        key: code,
        label: `${code}/PLN`,
        asOf: formatDateLong(currency.date),
        value: formatRate(currency.rate),
        change: currency.previousRate === null ? undefined : changePercent(currency.previousRate, currency.rate),
        changeSuffix: '%',
      },
    ]
  })
  const readings = [...indicatorReadings, ...currencyReadings]
  const isLoading = (!indicators && !haveIndicatorsFailed) || (!currencies && !haveCurrenciesFailed)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gospodarka</CardTitle>
        <CardDescription>Ostatnie odczyty i kursy średnie NBP</CardDescription>
        <CardAction>
          <Link to={paths.macro.economy} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
            Więcej
            <ArrowRight />
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        {isLoading && <Skeleton className="h-48 rounded-lg" />}
        {!isLoading && readings.length === 0 && (
          <p className="text-sm text-destructive">Nie udało się wczytać danych makro. Odśwież stronę.</p>
        )}
        {!isLoading && readings.length > 0 && (
          <dl className="divide-y text-[13px]">
            {readings.map((x) => (
              <div
                key={x.key}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <dt>
                  {x.label}
                  <div className="text-xs text-muted-foreground">{x.asOf}</div>
                </dt>
                <dd className="text-right tabular-nums">{x.value}</dd>
                <dd className="min-w-16 text-right">
                  {x.change !== undefined && <Delta value={x.change} suffix={x.changeSuffix} />}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </CardContent>
    </Card>
  )
}
