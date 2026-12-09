import type { PortfolioPosition } from '@/api/portfolios/models'
import { createDataTableColumnHelper } from '@/shared/components/data-table'
import { TickerLink } from '@/shared/components/TickerLink'
import { formatDateLong, formatPln, formatPrice, formatQuantity, orDash } from '@/shared/lib/format'

export type PositionRow = PortfolioPosition & { id: string }

const helper = createDataTableColumnHelper<PositionRow>()

export const positionColumns = helper.columns([
  helper.accessor('ticker', {
    header: 'Ticker',
    meta: { className: 'font-mono font-semibold' },
    cell: (info) => <TickerLink ticker={info.getValue()} />,
  }),
  helper.accessor('name', { header: 'Spółka' }),
  helper.accessor('quantity', {
    header: 'Ilość',
    enableGlobalFilter: false,
    meta: { align: 'end', className: 'tabular-nums' },
    cell: (info) => formatQuantity(info.getValue()),
  }),
  helper.accessor((x) => x.close ?? undefined, {
    id: 'close',
    sortUndefined: 'last',
    header: 'Ostatni kurs',
    enableGlobalFilter: false,
    meta: { align: 'end', className: 'tabular-nums' },
    cell: (info) => orDash(info.getValue(), formatPrice),
  }),
  helper.accessor((x) => x.priceDate ?? undefined, {
    id: 'priceDate',
    sortUndefined: 'last',
    header: 'Z dnia',
    enableGlobalFilter: false,
    meta: { className: 'whitespace-nowrap' },
    cell: (info) => orDash(info.getValue(), formatDateLong),
  }),
  helper.accessor((x) => x.value ?? undefined, {
    id: 'value',
    sortUndefined: 'last',
    header: 'Wartość',
    enableGlobalFilter: false,
    meta: { align: 'end', className: 'tabular-nums' },
    cell: (info) => orDash(info.getValue(), formatPln),
  }),
])
