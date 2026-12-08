import { useState } from 'react'
import { TriangleAlert } from 'lucide-react'

import { PageHeader } from '@/shared/components/PageHeader'
import { Alert, AlertDescription, AlertTitle } from '@/shared/components/ui/alert'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { formatDateFull } from '@/shared/lib/format'
import { useCurrentUser } from '@/shared/auth/useCurrentUser'
import { AllocationCard } from '../components/AllocationCard'
import { HoldingsCard } from '../components/HoldingsCard'
import { KpiCards } from '../components/KpiCards'
import { MacroCard } from '../components/MacroCard'
import { PortfolioValueCard } from '../components/PortfolioValueCard'
import { SignalsCard } from '../components/SignalsCard'
import { useDashboard } from '../hooks/useDashboard'

const twoToOneGridClass = 'grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'

export function DashboardPage() {
  const { data: dashboard, isPending, isError } = useDashboard()
  const [today] = useState(() => new Date())
  const user = useCurrentUser()

  return (
    <>
      <PageHeader title={`Dzień dobry, ${user.name}`} description={formatDateFull(today)} />

      {isPending && <DashboardSkeleton />}

      {isError && (
        <Alert variant="destructive">
          <TriangleAlert />
          <AlertTitle>Nie udało się wczytać danych</AlertTitle>
          <AlertDescription>Odśwież stronę albo spróbuj ponownie za chwilę.</AlertDescription>
        </Alert>
      )}

      {dashboard && (
        <>
          <KpiCards kpi={dashboard.kpi} history={dashboard.history} />
          <div className={`${twoToOneGridClass} mb-4`}>
            <PortfolioValueCard history={dashboard.history} />
            <SignalsCard signals={dashboard.signals} />
          </div>
          <div className={twoToOneGridClass}>
            <HoldingsCard holdings={dashboard.holdings} />
            <div className="grid content-start gap-4">
              <AllocationCard allocation={dashboard.allocation} />
              <MacroCard readings={dashboard.macro} />
            </div>
          </div>
        </>
      )}
    </>
  )
}

function DashboardSkeleton() {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((x) => (
          <Skeleton key={x} className="h-[126px] rounded-lg" />
        ))}
      </div>
      <div className={twoToOneGridClass}>
        <Skeleton className="h-[520px] rounded-lg" />
        <Skeleton className="h-[520px] rounded-lg" />
      </div>
    </div>
  )
}
