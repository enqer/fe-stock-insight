import type { Currency } from '@/api/currencies/models'
import { createDataTableColumnHelper } from '@/shared/components/data-table'
import { Delta } from '@/shared/components/Delta'
import { Sparkline } from '@/shared/components/Sparkline'
import { Badge } from '@/shared/components/ui/badge'
import { changePercent } from '@/shared/lib/changePercent'
import { formatCapitalized, formatDateLong, formatRate, orDash } from '@/shared/lib/format'

const changeSincePrevious = (currency: Currency) =>
  currency.rate !== null && currency.previousRate !== null
    ? changePercent(currency.previousRate, currency.rate)
    : undefined

const helper = createDataTableColumnHelper<Currency>()

export const currencyColumns = helper.columns([
  helper.accessor('code', {
    header: 'Kod',
    meta: { className: 'font-mono font-semibold' },
    cell: (info) => <Badge variant="outline">{info.getValue()}</Badge>,
  }),
  helper.accessor('name', { header: 'Waluta', cell: (info) => formatCapitalized(info.getValue()) }),
  helper.accessor((x) => x.rate ?? undefined, {
    id: 'rate',
    sortUndefined: 'last',
    header: 'Kurs średni',
    enableGlobalFilter: false,
    meta: { align: 'end', className: 'tabular-nums' },
    cell: (info) => orDash(info.getValue(), formatRate),
  }),
  helper.accessor(changeSincePrevious, {
    id: 'change',
    sortUndefined: 'last',
    header: 'Zmiana',
    enableGlobalFilter: false,
    meta: { align: 'end' },
    cell: (info) => {
      const change = info.getValue()
      return change === undefined ? '–' : <Delta value={change} />
    },
  }),
  helper.display({
    id: 'trend',
    header: 'Ostatni rok',
    cell: (info) => <Sparkline data={info.row.original.recentRates} colorByTrend={false} />,
  }),
  helper.accessor((x) => x.date ?? undefined, {
    id: 'date',
    sortUndefined: 'last',
    header: 'Tabela z dnia',
    enableGlobalFilter: false,
    meta: { className: 'whitespace-nowrap' },
    cell: (info) => orDash(info.getValue(), formatDateLong),
  }),
])
