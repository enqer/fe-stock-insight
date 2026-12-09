import type { Company } from '@/api/instruments/models'
import { createDataTableColumnHelper } from '@/shared/components/data-table'
import { Sparkline } from '@/shared/components/Sparkline'
import { TickerLink } from '@/shared/components/TickerLink'
import { WatchButton } from '@/shared/components/WatchButton'
import { formatNumber, formatPrice, formatSentenceCase, orDash } from '@/shared/lib/format'

const helper = createDataTableColumnHelper<Company>()

export const companyColumns = helper.columns([
  helper.display({
    id: 'watch',
    header: '',
    meta: { className: 'w-10' },
    cell: (info) => <WatchButton ticker={info.row.original.ticker} />,
  }),
  helper.accessor('ticker', {
    header: 'Ticker',
    meta: { className: 'font-mono font-semibold' },
    cell: (info) => <TickerLink ticker={info.getValue()} />,
  }),
  helper.accessor('name', { header: 'Nazwa' }),
  helper.accessor((x) => x.sector ?? undefined, {
    id: 'sector',
    sortUndefined: 'last',
    header: 'Sektor',
    enableGlobalFilter: false,
    cell: (info) => {
      const sector = info.getValue()
      return sector === undefined ? (
        <span className="text-muted-foreground">Brak sektora</span>
      ) : (
        formatSentenceCase(sector)
      )
    },
  }),
  helper.accessor((x) => x.close ?? undefined, {
    id: 'close',
    sortUndefined: 'last',
    header: 'Kurs',
    enableGlobalFilter: false,
    meta: { align: 'end' },
    cell: (info) => orDash(info.getValue(), formatPrice),
  }),
  helper.accessor((x) => x.volume ?? undefined, {
    id: 'volume',
    sortUndefined: 'last',
    header: 'Wolumen',
    enableGlobalFilter: false,
    meta: { align: 'end' },
    cell: (info) => orDash(info.getValue(), (volume) => formatNumber(volume, 0)),
  }),
  helper.display({
    id: 'trend',
    header: 'Ostatni rok',
    cell: (info) => <Sparkline data={info.row.original.recentCloses} />,
  }),
])
