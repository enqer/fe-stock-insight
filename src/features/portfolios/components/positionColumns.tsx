import type { PortfolioPosition } from '@/api/portfolios/models'
import type { ScreenerVerdict } from '@/api/screener/models'
import { createDataTableColumnHelper } from '@/shared/components/data-table'
import { Delta } from '@/shared/components/Delta'
import { GateVerdictLabel } from '@/shared/components/GateVerdictLabel'
import { TickerLink } from '@/shared/components/TickerLink'
import {
  formatDateLong,
  formatNumber,
  formatPln,
  formatPrice,
  formatQuantity,
  formatSigned,
  orDash,
} from '@/shared/lib/format'

export type PositionRow = PortfolioPosition & {
  id: string
  shareOfPortfolio: number | null
  verdict: ScreenerVerdict | null | undefined
}

const PERCENT = 100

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
  helper.accessor((x) => x.cost / x.quantity, {
    id: 'averagePrice',
    header: 'Śr. cena zakupu',
    enableGlobalFilter: false,
    meta: { align: 'end', className: 'tabular-nums' },
    cell: (info) => formatPrice(info.getValue()),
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
  helper.accessor((x) => x.profit ?? undefined, {
    id: 'profit',
    sortUndefined: 'last',
    header: 'Zysk',
    enableGlobalFilter: false,
    meta: { align: 'end', className: 'tabular-nums' },
    cell: (info) => {
      const { profit, cost } = info.row.original
      if (profit === null) return '–'
      return (
        <div className="grid justify-items-end">
          <span>{formatSigned(profit, ' zł')}</span>
          {cost > 0 && <Delta value={(profit / cost) * PERCENT} />}
        </div>
      )
    },
  }),
  helper.accessor((x) => x.shareOfPortfolio ?? undefined, {
    id: 'shareOfPortfolio',
    sortUndefined: 'last',
    header: 'Udział',
    enableGlobalFilter: false,
    meta: { align: 'end', className: 'tabular-nums' },
    cell: (info) => orDash(info.getValue(), (x) => `${formatNumber(x * PERCENT, 1)}%`),
  }),
  helper.display({
    id: 'verdict',
    header: 'Bramka',
    cell: (info) => <GateVerdictLabel verdict={info.row.original.verdict} />,
  }),
])
