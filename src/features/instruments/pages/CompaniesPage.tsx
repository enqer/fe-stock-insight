import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { PageHeader } from '@/shared/components/PageHeader'
import { paths } from '@/shared/config/paths'
import { DataTable } from '@/shared/components/data-table'
import { companyColumns } from '../components/companyColumns'
import { SectorSelect } from '../components/SectorSelect'
import { useCompanies } from '@/shared/hooks/useCompanies'
import { ALL_SECTORS, matchesSector, sectorGroups } from '../utils/sectorFilter'

export function CompaniesPage() {
  const { data: companies, isPending, isError } = useCompanies()
  const navigate = useNavigate()
  const [sectorFilter, setSectorFilter] = useState(ALL_SECTORS)
  const groups = useMemo(() => sectorGroups(companies ?? []), [companies])
  const visibleCompanies = useMemo(
    () => companies?.filter((x) => matchesSector(x, sectorFilter)),
    [companies, sectorFilter],
  )

  return (
    <>
      <PageHeader title="Lista spółek" />
      <DataTable
        data={visibleCompanies}
        columns={companyColumns}
        onRowClick={(company) => navigate(paths.instruments.detail(company.ticker))}
        isLoading={isPending}
        errorMessage={isError && !companies ? 'Nie udało się pobrać listy spółek.' : undefined}
        emptyMessage="Brak spółek."
        searchPlaceholder="Szukaj po nazwie lub tickerze"
        initialSorting={[{ id: 'ticker', desc: false }]}
        toolbar={<SectorSelect groups={groups} value={sectorFilter} onChange={setSectorFilter} />}
      />
    </>
  )
}
