import type { Portfolio } from '@/api/portfolios/models'
import { StatCard } from '@/shared/components/StatCard'
import { formatPln, orDash } from '@/shared/lib/format'

export function PortfolioStats({ portfolio }: { portfolio: Portfolio }) {
  const { value, cash, netDeposits, profit } = portfolio
  const profitPercent = profit !== null && netDeposits > 0 ? (profit / netDeposits) * 100 : undefined

  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Wartość"
        value={orDash(value, formatPln)}
        hint={value === null ? 'część pozycji bez kursu' : 'gotówka i pozycje po ostatnim kursie'}
      />
      <StatCard label="Gotówka" value={formatPln(cash)} />
      <StatCard label="Wpłaty netto" value={formatPln(netDeposits)} hint="wpłaty minus wypłaty" />
      <StatCard label="Zysk" value={orDash(profit, formatPln)} delta={profitPercent} hint="wobec wpłat netto" />
    </div>
  )
}
