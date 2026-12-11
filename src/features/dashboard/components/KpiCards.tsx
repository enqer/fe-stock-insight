import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import type { Portfolio } from '@/api/portfolios/models'
import { StatCard } from '@/shared/components/StatCard'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { passingGateScreenerUrl } from '@/shared/config/screenerLinks'
import { useMacroIndicators } from '@/shared/hooks/useMacroIndicators'
import { useScreenerVerdicts } from '@/shared/hooks/useScreenerVerdicts'
import { formatMonthYear, formatPln } from '@/shared/lib/format'
import { formatMacroValue } from '@/shared/lib/formatMacroValue'
import { usePortfoliosOverview } from '../hooks/usePortfoliosOverview'
import { countLabel } from '../utils/countLabel'

const POLAND = 'PL'
const REFERENCE_RATE_CODE = 'INRT'
const PERCENT = 100
const NO_VALUE = '–'
const PORTFOLIO_FORMS = { one: 'portfel', few: 'portfele', many: 'portfeli' }

const sumOrNull = (values: (number | null)[]) =>
  values.every((x) => x !== null) ? values.reduce<number>((sum, x) => sum + x, 0) : null

function portfolioTotals(portfolios: Portfolio[]) {
  const value = sumOrNull(portfolios.map((x) => x.value))
  const profit = sumOrNull(portfolios.map((x) => x.profit))
  const netDeposits = portfolios.reduce((sum, x) => sum + x.netDeposits, 0)
  const profitPercent = profit !== null && netDeposits > 0 ? (profit / netDeposits) * PERCENT : undefined
  return { value, profit, profitPercent }
}

function statValue<T>(value: T | undefined, isError: boolean, format: (value: T) => ReactNode): ReactNode {
  if (value !== undefined) return format(value)
  return isError ? NO_VALUE : <Skeleton className="h-8 w-32" />
}

const plnOrDash = (value: number | null) => (value === null ? NO_VALUE : formatPln(value))

export function KpiCards() {
  const { portfolios, isError: havePortfoliosFailed } = usePortfoliosOverview()
  const { data: verdicts, isError: haveVerdictsFailed } = useScreenerVerdicts()
  const { data: indicators, isError: haveIndicatorsFailed } = useMacroIndicators(POLAND)
  const totals = portfolios && portfolioTotals(portfolios)
  const passingCount = verdicts?.filter((x) => x.gateReason === 'Passed').length
  const referenceRate = indicators?.find((x) => x.code === REFERENCE_RATE_CODE)
  const rate = referenceRate?.value ?? null
  const previousRate = referenceRate?.previousValue ?? null
  const rateChange = rate !== null && previousRate !== null ? rate - previousRate : undefined

  return (
    <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Wartość portfeli"
        value={statValue(totals?.value, havePortfoliosFailed, plnOrDash)}
        hint={
          portfolios &&
          (portfolios.length > 0 ? countLabel(portfolios.length, PORTFOLIO_FORMS) : 'Nie masz jeszcze portfela')
        }
      />
      <StatCard
        label="Zysk portfeli"
        value={statValue(totals?.profit, havePortfoliosFailed, plnOrDash)}
        delta={totals?.profitPercent}
        hint={portfolios && 'wobec wpłat netto'}
      />
      <StatCard
        label="Przechodzą dziś bramkę"
        value={statValue(passingCount, haveVerdictsFailed, (x) => x)}
        hint={
          verdicts && (
            <>
              z {verdicts.length} ocenianych spółek ·{' '}
              <Link to={passingGateScreenerUrl} className="underline underline-offset-2">
                pokaż
              </Link>
            </>
          )
        }
      />
      <StatCard
        label="Stopa referencyjna NBP"
        value={statValue(indicators, haveIndicatorsFailed, () =>
          rate === null ? NO_VALUE : formatMacroValue(rate, referenceRate?.unit ?? null),
        )}
        delta={rateChange}
        deltaSuffix=" pp"
        hint={referenceRate?.period && `odczyt ${formatMonthYear(referenceRate.period)}`}
      />
    </div>
  )
}
