import type { Instrument } from '@/api/instruments/models'
import { StatCard } from '@/shared/components/StatCard'
import { formatDateLong, formatNumber, orDash, formatPrice } from '@/shared/lib/format'
import { changePercent } from '@/shared/lib/changePercent'
import { useInstrumentPrices } from '@/shared/hooks/useInstrumentPrices'
import { volumeVsMonthAveragePercent } from '../utils/volumeVsMonthAveragePercent'

export function InstrumentStats({ instrument }: { instrument: Instrument }) {
  const { close, previousClose, volume, date } = instrument
  const dayChangePercent = close !== null && previousClose !== null ? changePercent(previousClose, close) : undefined
  const { data: prices } = useInstrumentPrices(instrument.ticker)
  const volumeVsAveragePercent = prices ? volumeVsMonthAveragePercent(prices) : undefined

  return (
    <div className="mb-4 grid gap-4 sm:grid-cols-2">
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
    </div>
  )
}
