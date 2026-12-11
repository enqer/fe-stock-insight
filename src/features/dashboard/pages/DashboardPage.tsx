import { useState } from 'react'

import { PageHeader } from '@/shared/components/PageHeader'
import { formatDateFull } from '@/shared/lib/format'
import { useCurrentUser } from '@/shared/auth/useCurrentUser'
import { KpiCards } from '../components/KpiCards'
import { MacroCard } from '../components/MacroCard'
import { PortfoliosCard } from '../components/PortfoliosCard'
import { WatchlistCard } from '../components/WatchlistCard'

export function DashboardPage() {
  const [today] = useState(() => new Date())
  const user = useCurrentUser()

  return (
    <>
      <PageHeader title={`Dzień dobry, ${user.name}`} description={formatDateFull(today)} />
      <KpiCards />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <WatchlistCard />
        <div className="grid content-start gap-4">
          <PortfoliosCard />
          <MacroCard />
        </div>
      </div>
    </>
  )
}
