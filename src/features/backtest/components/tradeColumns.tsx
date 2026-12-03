import type { Trade, TradeSide } from '@/api/backtest/models'
import { createDataTableColumnHelper } from '@/shared/components/data-table'
import { TickerLink } from '@/shared/components/TickerLink'
import { Badge } from '@/shared/components/ui/badge'
import { formatDateLong, formatPrice } from '@/shared/lib/format'

export type TradeRow = Trade & { id: string }

const SIDE: Record<TradeSide, { label: string; variant: 'gain' | 'loss' }> = {
  Buy: { label: 'Kupno', variant: 'gain' },
  Sell: { label: 'Sprzedaż', variant: 'loss' },
}

const helper = createDataTableColumnHelper<TradeRow>()

export const tradeColumns = helper.columns([
  helper.accessor('date', {
    header: 'Data',
    enableGlobalFilter: false,
    meta: { className: 'whitespace-nowrap' },
    cell: (info) => formatDateLong(info.getValue()),
  }),
  helper.accessor('side', {
    header: 'Operacja',
    enableGlobalFilter: false,
    cell: (info) => <Badge variant={SIDE[info.getValue()].variant}>{SIDE[info.getValue()].label}</Badge>,
  }),
  helper.accessor('ticker', {
    header: 'Ticker',
    meta: { className: 'font-mono font-semibold' },
    cell: (info) => <TickerLink ticker={info.getValue()} />,
  }),
  helper.accessor('price', {
    header: 'Kurs',
    enableGlobalFilter: false,
    meta: { align: 'end' },
    cell: (info) => formatPrice(info.getValue()),
  }),
])
