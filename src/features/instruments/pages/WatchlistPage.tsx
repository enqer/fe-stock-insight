import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

import { PageHeader } from '@/shared/components/PageHeader'
import { DataTable } from '@/shared/components/data-table'
import { paths } from '@/shared/config/paths'
import { useCompanies } from '@/shared/hooks/useCompanies'
import { useWatchlist } from '@/shared/hooks/useWatchlist'
import { companyColumns } from '../components/companyColumns'

export function WatchlistPage() {
  const navigate = useNavigate()
  const { data: companies, isPending: areCompaniesLoading, isError: haveCompaniesFailed } = useCompanies()
  const { data: watchlist, isPending: isWatchlistLoading, isError: hasWatchlistFailed } = useWatchlist()
  const watchedCompanies = useMemo(
    () => (companies && watchlist ? companies.filter((x) => watchlist.includes(x.ticker)) : undefined),
    [companies, watchlist],
  )

  return (
    <>
      <PageHeader title="Obserwowane" description="Spółki oznaczone gwiazdką na liście spółek albo na ich stronie." />
      <DataTable
        data={watchedCompanies}
        columns={companyColumns}
        onRowClick={(company) => navigate(paths.instruments.detail(company.ticker))}
        isLoading={areCompaniesLoading || isWatchlistLoading}
        errorMessage={
          (haveCompaniesFailed || hasWatchlistFailed) && !watchedCompanies
            ? 'Nie udało się pobrać obserwowanych spółek.'
            : undefined
        }
        emptyMessage="Nie obserwujesz jeszcze żadnej spółki. Oznacz ją gwiazdką na liście spółek."
        searchPlaceholder="Szukaj po nazwie lub tickerze"
        initialSorting={[{ id: 'ticker', desc: false }]}
      />
    </>
  )
}
