import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { TriangleAlert } from 'lucide-react'

import { isBadRequest, isNotFound } from '@/api/client'
import type { PortfolioTransaction } from '@/api/portfolios/models'
import { PageHeader } from '@/shared/components/PageHeader'
import { DataTable } from '@/shared/components/data-table'
import { Alert, AlertDescription, AlertTitle } from '@/shared/components/ui/alert'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { paths } from '@/shared/config/paths'
import { useScreenerVerdicts } from '@/shared/hooks/useScreenerVerdicts'
import { formatDateLong } from '@/shared/lib/format'
import { CashFlowDialog } from '../components/CashFlowDialog'
import { PortfolioMenu } from '../components/PortfolioMenu'
import { PortfolioStats } from '../components/PortfolioStats'
import { positionColumns, type PositionRow } from '../components/positionColumns'
import { TRANSACTION_KIND, transactionColumns } from '../components/transactionColumns'
import { TradeDialog } from '../components/TradeDialog'
import { useDeleteTransaction } from '../hooks/useDeleteTransaction'
import { usePortfolio } from '../hooks/usePortfolio'

const sectionTitleClass = 'mb-3 text-lg font-semibold'

export function PortfolioPage() {
  const portfolioId = useParams().portfolioId ?? ''
  const navigate = useNavigate()
  const { data: portfolio, isPending, error } = usePortfolio(portfolioId)
  const { mutate: deleteTransactionById } = useDeleteTransaction(portfolioId)
  const { data: verdicts } = useScreenerVerdicts()

  const columns = useMemo(
    () =>
      transactionColumns((transaction: PortfolioTransaction) => {
        const description = `${TRANSACTION_KIND[transaction.kind].label} z dnia ${formatDateLong(transaction.date)}`
        if (!window.confirm(`Usunąć transakcję: ${description}?`)) return
        deleteTransactionById(transaction.id, {
          onError: (error) =>
            window.alert(
              isBadRequest(error)
                ? 'Nie można usunąć tej transakcji: późniejsze transakcje od niej zależą (np. sprzedaż kupionych akcji albo wydatek z tej wpłaty).'
                : 'Nie udało się usunąć transakcji. Spróbuj ponownie.',
            ),
        })
      }),
    [deleteTransactionById],
  )

  if (isPending) return <Skeleton className="h-96 rounded-lg" />

  if (!portfolio) {
    return (
      <Alert variant="destructive">
        <TriangleAlert />
        <AlertTitle>{isNotFound(error) ? 'Nie ma takiego portfela' : 'Nie udało się wczytać portfela'}</AlertTitle>
        <AlertDescription>
          {isNotFound(error)
            ? 'Wybierz portfel z menu albo załóż nowy.'
            : 'Odśwież stronę albo spróbuj ponownie za chwilę.'}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <>
      <PageHeader
        title={portfolio.name}
        description="Wycena po ostatnim kursie zamknięcia"
        actions={
          <>
            <CashFlowDialog portfolioId={portfolio.id} />
            <TradeDialog portfolioId={portfolio.id} positions={portfolio.positions} />
            <PortfolioMenu portfolioId={portfolio.id} name={portfolio.name} />
          </>
        }
      />
      <PortfolioStats portfolio={portfolio} />

      <h2 className={sectionTitleClass}>Pozycje</h2>
      <div className="mb-6">
        <DataTable
          data={portfolio.positions.map((x): PositionRow => ({
            ...x,
            id: x.instrumentId,
            shareOfPortfolio: x.value !== null && portfolio.value ? x.value / portfolio.value : null,
            verdict: verdicts && (verdicts.find((y) => y.ticker === x.ticker) ?? null),
          }))}
          columns={positionColumns}
          isLoading={false}
          emptyMessage="Portfel nie ma jeszcze żadnych akcji."
          searchPlaceholder="Szukaj po tickerze lub nazwie"
          initialSorting={[{ id: 'value', desc: true }]}
          onRowClick={(position) => navigate(paths.instruments.detail(position.ticker))}
        />
      </div>

      <h2 className={sectionTitleClass}>Transakcje</h2>
      <DataTable
        data={portfolio.transactions}
        columns={columns}
        isLoading={false}
        emptyMessage="Brak transakcji. Zacznij od wpłaty."
        searchPlaceholder="Szukaj po tickerze lub operacji"
        initialSorting={[{ id: 'date', desc: true }]}
        onRowClick={(transaction) => {
          if (transaction.ticker) navigate(paths.instruments.detail(transaction.ticker))
        }}
      />
    </>
  )
}
