import { useState } from 'react'
import { TriangleAlert } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/shared/components/ui/alert'
import { formatDateLong } from '@/shared/lib/format'
import { useInstrumentFundamentals } from '../hooks/useInstrumentFundamentals'

const STALE_REPORT_MONTHS = 9
const STALE_PRICE_DAYS = 90
const DAY_MILLISECONDS = 86_400_000

const isoDay = (date: Date) => date.toISOString().slice(0, 10)

function addMonths(isoDate: string, months: number) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return isoDay(new Date(Date.UTC(year, month - 1 + months, day)))
}

const daysBetween = (fromIsoDate: string, toIsoDate: string) =>
  (Date.parse(toIsoDate) - Date.parse(fromIsoDate)) / DAY_MILLISECONDS

export function DataWarnings({ ticker }: { ticker: string }) {
  const { data: fundamentals } = useInstrumentFundamentals(ticker, true)
  const [today] = useState(() => isoDay(new Date()))
  if (!fundamentals) return null

  const referenceDay = fundamentals.priceDate ?? today
  const warnings: string[] = []
  if (fundamentals.latestReportPeriod === null) {
    warnings.push('Brak opublikowanych sprawozdań — wskaźniki wyceny i ocena algorytmu nie mają podstaw.')
  } else if (addMonths(fundamentals.latestReportPeriod, STALE_REPORT_MONTHS) < referenceDay) {
    warnings.push(
      `Ostatni raport jest za okres do ${formatDateLong(fundamentals.latestReportPeriod)} — wskaźniki opierają się na danych sprzed ponad ${STALE_REPORT_MONTHS} miesięcy.`,
    )
  }
  if (fundamentals.priceDate !== null && daysBetween(fundamentals.priceDate, today) > STALE_PRICE_DAYS) {
    warnings.push(
      `Ostatni kurs pochodzi z ${formatDateLong(fundamentals.priceDate)} — notowania mogły zostać zawieszone, a algorytm nie kupuje spółek z kursem starszym niż ${STALE_PRICE_DAYS} dni.`,
    )
  }
  if (warnings.length === 0) return null

  return (
    <Alert className="mb-4">
      <TriangleAlert />
      <AlertTitle>Uwaga na dane</AlertTitle>
      <AlertDescription>
        <ul className="grid gap-1">
          {warnings.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  )
}
