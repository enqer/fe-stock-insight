import { useState } from 'react'

import { PageHeader } from '@/shared/components/PageHeader'
import { DataTable } from '@/shared/components/data-table'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { useMacroIndicators } from '@/shared/hooks/useMacroIndicators'
import { MacroIndicatorCard } from '../components/MacroIndicatorCard'
import { macroIndicatorColumns } from '../components/macroIndicatorColumns'

const DEFAULT_INDICATOR_CODE = 'CPIY'

export function EconomyPage() {
  const { data: indicators, isPending, isError } = useMacroIndicators('PL')
  const [selectedId, setSelectedId] = useState<string>()
  const defaultIndicator = indicators?.find((x) => x.code === DEFAULT_INDICATOR_CODE) ?? indicators?.[0]
  const selectedIndicator = indicators?.find((x) => x.id === selectedId) ?? defaultIndicator

  return (
    <>
      <PageHeader title="Gospodarka" description="Wskaźniki makroekonomiczne" />
      {isPending && <Skeleton className="mb-4 h-[388px] rounded-lg" />}
      {selectedIndicator && <MacroIndicatorCard indicator={selectedIndicator} />}
      <DataTable
        data={indicators}
        columns={macroIndicatorColumns}
        isLoading={isPending}
        errorMessage={isError && !indicators ? 'Nie udało się pobrać wskaźników.' : undefined}
        emptyMessage="Brak wskaźników."
        searchPlaceholder="Szukaj po kodzie lub nazwie"
        initialSorting={[{ id: 'code', desc: false }]}
        onRowClick={(indicator) => setSelectedId(indicator.id)}
        selectedRowId={selectedIndicator?.id}
      />
    </>
  )
}
