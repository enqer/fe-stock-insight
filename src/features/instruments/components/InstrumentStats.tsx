import type { Instrument } from '@/api/instruments/models'
import { StatCard } from '@/shared/components/StatCard'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { formatDateLong, formatNumber, orDash, formatPrice } from '@/shared/lib/format'
import { changePercent } from '@/shared/lib/changePercent'
import { useInstrumentPrices } from '@/shared/hooks/useInstrumentPrices'
import { useInstrumentFundamentals } from '../hooks/useInstrumentFundamentals'
import { volumeVsMonthAveragePercent } from '../utils/volumeVsMonthAveragePercent'

const MILLION = 1_000_000

const formatRatio = (value: number) => formatNumber(value, 2)
const formatPercent = (value: number) => `${formatNumber(value, 1)}%`

export function InstrumentStats({ instrument }: { instrument: Instrument }) {
  const { close, previousClose, volume, date } = instrument
  const isStock = instrument.kind === 'Stock'
  const dayChangePercent = close !== null && previousClose !== null ? changePercent(previousClose, close) : undefined
  const { data: prices } = useInstrumentPrices(instrument.ticker)
  const { data: fundamentals, isPending: areFundamentalsPending } = useInstrumentFundamentals(
    instrument.ticker,
    isStock,
  )
  const fundamentalValue = (value: number | null | undefined, format: (value: number) => string) =>
    areFundamentalsPending ? <Skeleton className="h-8 w-28" /> : orDash(value, format)
  const volumeVsAveragePercent = prices ? volumeVsMonthAveragePercent(prices) : undefined

  return (
    <div className={`mb-4 grid gap-4 sm:grid-cols-2 ${isStock ? 'xl:grid-cols-4' : ''}`}>
      <StatCard
        label="Ostatni kurs"
        value={orDash(close, formatPrice)}
        delta={dayChangePercent}
        hint={date ? `sesja ${formatDateLong(date)}` : 'brak notowań'}
      />
      <StatCard
        label="Wolumen"
        value={orDash(volume, (x) => formatNumber(x, 0))}
        delta={volumeVsAveragePercent}
        hint={volumeVsAveragePercent === undefined ? 'na ostatniej sesji' : 'wg średniej z miesiąca'}
      />
      {isStock && (
        <>
          <StatCard
            label="Kapitalizacja"
            value={fundamentalValue(fundamentals?.marketCap, (x) => `${formatNumber(x / MILLION, 0)} mln zł`)}
            hint={
              fundamentals &&
              `C/Z ${orDash(fundamentals.priceToEarnings, formatRatio)} · C/WK ${orDash(fundamentals.priceToBook, formatRatio)}`
            }
          />
          <StatCard
            label="Stopa dywidendy"
            value={fundamentalValue(fundamentals?.dividendYield, formatPercent)}
            hint={fundamentals && `ROE ${orDash(fundamentals.returnOnEquity, formatPercent)}`}
          />
        </>
      )}
    </div>
  )
}
