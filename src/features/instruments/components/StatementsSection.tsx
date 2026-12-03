import { useState } from 'react'

import type { FinancialProfile } from '@/api/instruments/models'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { statementSections } from '../config/statementSections'
import { useInstrumentStatements } from '../hooks/useInstrumentStatements'
import { STATEMENT_CHANGES, type ChangeId } from '../utils/statementChange'
import { StatementsTable } from './StatementsTable'

export function StatementsSection({ ticker, profile }: { ticker: string; profile: FinancialProfile }) {
  const { data: statements, isPending, isError } = useInstrumentStatements(ticker)
  const [shownChanges, setShownChanges] = useState<ChangeId[]>([])
  const visibleChangesInFixedOrder = STATEMENT_CHANGES.filter((x) => shownChanges.includes(x.id))

  const toggleChange = (id: ChangeId) =>
    setShownChanges((shown) => (shown.includes(id) ? shown.filter((x) => x !== id) : [...shown, id]))

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="mb-1 text-lg font-semibold">Sprawozdania kwartalne</h2>
          <p className="text-sm text-muted-foreground">Wartości w tys. zł.</p>
        </div>
        <div className="flex gap-2" role="group" aria-label="Dynamika">
          {STATEMENT_CHANGES.map((x) => {
            const isShown = shownChanges.includes(x.id)
            return (
              <Button
                key={x.id}
                size="sm"
                variant={isShown ? 'secondary' : 'outline'}
                aria-pressed={isShown}
                onClick={() => toggleChange(x.id)}
              >
                Dynamika {x.label}
              </Button>
            )
          })}
        </div>
      </div>
      {isPending && <Skeleton className="h-96 rounded-lg" />}
      {isError && !statements && <Card className="p-5 text-destructive">Nie udało się pobrać sprawozdań.</Card>}
      {statements?.length === 0 && <Card className="p-5 text-muted-foreground">Brak sprawozdań.</Card>}
      {statements && statements.length > 0 && (
        <Card className="px-2">
          <StatementsTable
            statements={statements}
            sections={statementSections(profile)}
            changes={visibleChangesInFixedOrder}
          />
        </Card>
      )}
    </section>
  )
}
