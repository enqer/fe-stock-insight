import { useMemo, useState } from 'react'

import { MACRO_KIND_LABEL, type MacroIndicator } from '@/api/macro/models'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { RangeTabs } from '@/shared/components/RangeTabs'
import { useMacroIndicatorValues } from '../hooks/useMacroIndicatorValues'
import { MACRO_RANGES, sliceMacroValues, type MacroRange } from '../utils/macroRange'
import { MacroChart } from './MacroChart'

export function MacroIndicatorCard({ indicator }: { indicator: MacroIndicator }) {
  const [range, setRange] = useState<MacroRange>('5L')
  const { data: values, isPending, isError } = useMacroIndicatorValues(indicator.id)
  const visibleValues = useMemo(() => sliceMacroValues(values ?? [], range), [values, range])
  const firstYear = values?.[0]?.period.slice(0, 4)
  const lastYear = values?.at(-1)?.period.slice(0, 4)
  const kindLabel = indicator.kind && MACRO_KIND_LABEL[indicator.kind]
  const dataYears = firstYear && lastYear && `dane ${firstYear}–${lastYear}`

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>{indicator.name ?? indicator.code}</CardTitle>
        <CardDescription>{[indicator.code, kindLabel, dataYears].filter(Boolean).join(' · ')}</CardDescription>
        <CardAction>
          <RangeTabs ranges={MACRO_RANGES} value={range} onChange={setRange} />
        </CardAction>
      </CardHeader>
      <CardContent>
        {isPending && <Skeleton className="h-[300px] rounded-lg" />}
        {isError && !values && <p className="text-sm text-destructive">Nie udało się pobrać historii wskaźnika.</p>}
        {values?.length === 0 && <p className="text-sm text-muted-foreground">Brak wartości.</p>}
        {visibleValues.length > 0 && <MacroChart data={visibleValues} unit={indicator.unit} />}
      </CardContent>
    </Card>
  )
}
