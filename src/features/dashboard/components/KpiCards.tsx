import { StatCard } from '@/shared/components/StatCard'
import { Badge } from '@/shared/components/ui/badge'
import { formatNumber, formatPln, formatSigned } from '@/shared/lib/format'
import { sampleEvery } from '@/shared/lib/sampleEvery'
import type { KpiSummary, RiskLevel, ValuePoint } from '../types/dashboard.types'
import { sliceRebasedHistory } from '../utils/historyRange'

const RISK: Record<RiskLevel, { label: string; variant: 'gain' | 'warning' | 'loss' }> = {
  low: { label: 'Niskie', variant: 'gain' },
  moderate: { label: 'Umiarkowane', variant: 'warning' },
  high: { label: 'Wysokie', variant: 'loss' },
}

const RECENT_SPARKLINE_SESSIONS = 30
const YEAR_TO_DATE_SPARKLINE_STEP = 4

type KpiCardsProps = {
  kpi: KpiSummary
  history: ValuePoint[]
}

export function KpiCards({ kpi, history }: KpiCardsProps) {
  const risk = RISK[kpi.riskLevel]
  const recentPortfolioValues = history.slice(-RECENT_SPARKLINE_SESSIONS).map((x) => x.portfolio)
  const yearToDatePortfolioValues = sampleEvery(
    sliceRebasedHistory(history, 'YTD').map((x) => x.portfolio),
    YEAR_TO_DATE_SPARKLINE_STEP,
  )
  const riskHint = `zmienność roczna · beta ${formatNumber(kpi.beta)} · maks. obsunięcie ${formatSigned(kpi.maxDrawdownPercent, '%', 1)}`

  return (
    <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Wartość portfeli"
        value={formatPln(kpi.portfolioValue)}
        delta={kpi.dayChangePercent}
        hint={`${formatSigned(kpi.dayChangeValue, ' zł')} dziś`}
        sparkline={recentPortfolioValues}
      />
      <StatCard
        label="Stopa zwrotu YTD"
        value={formatSigned(kpi.ytdReturnPercent, '%')}
        delta={kpi.ytdReturnPercent - kpi.benchmarkYtdPercent}
        deltaSuffix={' pp'}
        hint={`vs WIG ${formatSigned(kpi.benchmarkYtdPercent, '%')}`}
        sparkline={yearToDatePortfolioValues}
      />
      <StatCard
        label="Zysk niezrealizowany"
        value={formatPln(kpi.unrealizedProfitLoss)}
        delta={kpi.unrealizedProfitLossPercent}
        hint={`na ${kpi.positionsCount} pozycjach`}
      />
      <StatCard
        label="Ryzyko portfela"
        value={`${formatNumber(kpi.volatilityPercent, 1)}%`}
        badge={<Badge variant={risk.variant}>{risk.label}</Badge>}
        hint={riskHint}
      />
    </div>
  )
}
