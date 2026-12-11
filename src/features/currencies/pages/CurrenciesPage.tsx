import { useState } from 'react'

import { PageHeader } from '@/shared/components/PageHeader'
import { PriceCard } from '@/shared/components/PriceCard'
import { DataTable } from '@/shared/components/data-table'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { useCurrencies } from '@/shared/hooks/useCurrencies'
import { formatCapitalized, formatRate } from '@/shared/lib/format'
import { currencyColumns } from '../components/currencyColumns'

const DEFAULT_CURRENCY_CODE = 'EUR'

export function CurrenciesPage() {
  const { data: currencies, isPending, isError } = useCurrencies()
  const [selectedId, setSelectedId] = useState<string>()
  const defaultCurrency = currencies?.find((x) => x.code === DEFAULT_CURRENCY_CODE) ?? currencies?.[0]
  const selectedCurrency = currencies?.find((x) => x.id === selectedId) ?? defaultCurrency

  return (
    <>
      <PageHeader title="Waluty" description="Kursy średnie NBP (tabela A) wobec złotego" />
      {isPending && <Skeleton className="mb-4 h-[388px] rounded-lg" />}
      {selectedCurrency && (
        <PriceCard
          key={selectedCurrency.id}
          ticker={selectedCurrency.ticker}
          title={`${selectedCurrency.code}/PLN · ${formatCapitalized(selectedCurrency.name)}`}
          description="Kurs średni NBP"
          formatValue={formatRate}
          formatAxisValue={formatRate}
          className="mb-4"
        />
      )}
      <DataTable
        data={currencies}
        columns={currencyColumns}
        isLoading={isPending}
        errorMessage={isError && !currencies ? 'Nie udało się pobrać kursów walut.' : undefined}
        emptyMessage="Brak kursów walut."
        searchPlaceholder="Szukaj po kodzie lub nazwie"
        initialSorting={[{ id: 'code', desc: false }]}
        onRowClick={(currency) => setSelectedId(currency.id)}
        selectedRowId={selectedCurrency?.id}
      />
    </>
  )
}
