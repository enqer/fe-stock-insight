import { TriangleAlert } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { cn } from 'cn'

import { isNotFound } from '@/api/client'
import { PageHeader } from '@/shared/components/PageHeader'
import { PriceCard } from '@/shared/components/PriceCard'
import { WatchButton } from '@/shared/components/WatchButton'
import { Alert, AlertDescription, AlertTitle } from '@/shared/components/ui/alert'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { AssessmentCard } from '../components/AssessmentCard'
import { DataWarnings } from '../components/DataWarnings'
import { InstrumentStats } from '../components/InstrumentStats'
import { StatementsSection } from '../components/StatementsSection'
import { ValuationCard } from '../components/ValuationCard'
import { useInstrument } from '../hooks/useInstrument'

export function InstrumentPage() {
  const ticker = (useParams().ticker ?? '').toUpperCase()
  const { data: instrument, isPending, error } = useInstrument(ticker)

  if (isPending) return <Skeleton className="h-96 rounded-lg" />

  if (!instrument) {
    const isUnknownTicker = isNotFound(error)
    return (
      <Alert variant="destructive">
        <TriangleAlert />
        <AlertTitle>
          {isUnknownTicker ? `Nie ma instrumentu ${ticker}` : 'Nie udało się wczytać instrumentu'}
        </AlertTitle>
        <AlertDescription>
          {isUnknownTicker
            ? 'Sprawdź ticker albo wybierz spółkę z listy.'
            : 'Odśwież stronę albo spróbuj ponownie za chwilę.'}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <>
      <PageHeader
        title={instrument.name}
        description={[instrument.ticker, instrument.isin, instrument.kind === 'Index' && 'Indeks']
          .filter(Boolean)
          .join(' · ')}
        actions={instrument.kind === 'Stock' && <WatchButton ticker={instrument.ticker} />}
      />
      {instrument.kind === 'Stock' && <DataWarnings ticker={instrument.ticker} />}
      <InstrumentStats instrument={instrument} />
      {instrument.financialProfile && <AssessmentCard key={instrument.ticker} ticker={instrument.ticker} />}
      <div className={cn('mb-4 grid gap-4', instrument.financialProfile && 'xl:grid-cols-2')}>
        <PriceCard ticker={instrument.ticker} title="Kurs" description="Kursy dzienne zamknięcia" />
        {instrument.financialProfile && <ValuationCard key={instrument.ticker} ticker={instrument.ticker} />}
      </div>
      {instrument.financialProfile && (
        <StatementsSection ticker={instrument.ticker} profile={instrument.financialProfile} />
      )}
    </>
  )
}
