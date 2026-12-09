import { Trash2 } from 'lucide-react'

import type { PortfolioTransaction, TransactionKind } from '@/api/portfolios/models'
import { createDataTableColumnHelper } from '@/shared/components/data-table'
import { TickerLink } from '@/shared/components/TickerLink'
import { Badge } from '@/shared/components/ui/badge'
import { Button } from '@/shared/components/ui/button'
import { formatDateLong, formatPln, formatPrice, formatQuantity, orDash } from '@/shared/lib/format'

export const TRANSACTION_KIND: Record<TransactionKind, { label: string; variant: 'gain' | 'loss' | 'outline' }> = {
  Deposit: { label: 'Wpłata', variant: 'outline' },
  Withdrawal: { label: 'Wypłata', variant: 'outline' },
  Buy: { label: 'Kupno', variant: 'gain' },
  Sell: { label: 'Sprzedaż', variant: 'loss' },
}

const helper = createDataTableColumnHelper<PortfolioTransaction>()

export const transactionColumns = (onDelete: (transaction: PortfolioTransaction) => void) =>
  helper.columns([
    helper.accessor('date', {
      header: 'Data',
      enableGlobalFilter: false,
      meta: { className: 'whitespace-nowrap' },
      cell: (info) => formatDateLong(info.getValue()),
    }),
    helper.accessor((x) => TRANSACTION_KIND[x.kind].label, {
      id: 'kind',
      header: 'Operacja',
      cell: (info) => {
        const kind = TRANSACTION_KIND[info.row.original.kind]
        return <Badge variant={kind.variant}>{kind.label}</Badge>
      },
    }),
    helper.accessor((x) => x.ticker ?? undefined, {
      id: 'ticker',
      sortUndefined: 'last',
      header: 'Ticker',
      meta: { className: 'font-mono font-semibold' },
      cell: (info) => {
        const ticker = info.getValue()
        return ticker === undefined ? '–' : <TickerLink ticker={ticker} />
      },
    }),
    helper.accessor((x) => x.quantity ?? undefined, {
      id: 'quantity',
      sortUndefined: 'last',
      header: 'Ilość',
      enableGlobalFilter: false,
      meta: { align: 'end', className: 'tabular-nums' },
      cell: (info) => orDash(info.getValue(), formatQuantity),
    }),
    helper.accessor((x) => x.price ?? undefined, {
      id: 'price',
      sortUndefined: 'last',
      header: 'Kurs',
      enableGlobalFilter: false,
      meta: { align: 'end', className: 'tabular-nums' },
      cell: (info) => orDash(info.getValue(), formatPrice),
    }),
    helper.accessor('amount', {
      header: 'Kwota',
      enableGlobalFilter: false,
      meta: { align: 'end', className: 'tabular-nums' },
      cell: (info) => formatPln(info.getValue()),
    }),
    helper.accessor('fee', {
      header: 'Opłata',
      enableGlobalFilter: false,
      meta: { align: 'end', className: 'tabular-nums' },
      cell: (info) => formatPln(info.getValue()),
    }),
    helper.display({
      id: 'delete',
      header: '',
      cell: (info) => (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Usuń transakcję"
          onClick={(event) => {
            event.stopPropagation()
            onDelete(info.row.original)
          }}
        >
          <Trash2 />
        </Button>
      ),
    }),
  ])
