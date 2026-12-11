import { Check, Minus, X } from 'lucide-react'
import { cn } from 'cn'

import type { AssessedDecision, ConditionStatus, InstrumentAssessment, RejectionStage } from '@/api/instruments/models'
import type { GateReason } from '@/api/screener/models'
import { Badge } from '@/shared/components/ui/badge'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { formatDateLong, formatNumber, formatSigned, orDash } from '@/shared/lib/format'
import { useInstrumentAssessment } from '../hooks/useInstrumentAssessment'
import { AssessmentChart } from './AssessmentChart'

type CheckedReason = Exclude<GateReason, 'Passed' | 'OutsideUniverse'>

const PERCENT = 100

const CONDITION_LABEL: Record<CheckedReason, string> = {
  NoWacc: 'Koszt kapitału (WACC) policzony',
  Direction: 'Kierunek: co najmniej 2 z 3',
  RoicNotAboveWacc: 'ROIC powyżej WACC',
  RoiicBelowWacc: 'ROIIC nie niższy niż WACC',
  Dilution: 'Rozwodnienie do 5% rocznie',
  EarningsAnomaly: 'ROIC do 3× znormalizowanego',
}

const REJECTION_STAGE_TEXT: Record<RejectionStage, string> = {
  OutOfScope: 'Spółka jest poza zakresem modelu.',
  TooFewPeriodsInSource: 'Za krótka historia sprawozdań, żeby ją ocenić.',
  SeriesQuality: 'Sprawozdania nie przeszły kontroli jakości danych.',
  TooFewDecisions: 'Po odrzuceniu niepewnych okresów zostało za mało decyzji.',
}

const BANK_TEXT =
  'Banki są poza modelem: zwrot z zainwestowanego kapitału nie opisuje banku, bo depozyty są dla niego surowcem, a nie finansowaniem.'

const NO_DECISION_TEXT = 'Algorytm nie ma jeszcze decyzji dla tej spółki: czeka na publikację pierwszego raportu.'

const STATUS_ICON: Record<ConditionStatus, { icon: typeof Check; className: string; label: string }> = {
  Passed: { icon: Check, className: 'text-gain', label: 'spełniony' },
  Failed: { icon: X, className: 'text-loss', label: 'niespełniony' },
  Skipped: { icon: Minus, className: 'text-muted-foreground', label: 'pominięty' },
}

const formatPercent = (share: number) => `${formatNumber(share * PERCENT, 1)}%`

function conditionValue(reason: CheckedReason, decision: AssessedDecision): string {
  switch (reason) {
    case 'NoWacc':
      return orDash(decision.wacc, formatPercent)
    case 'Direction':
      return orDash(decision.directionCriteriaMet, (x) => `${x}/3`)
    case 'RoicNotAboveWacc':
      return orDash(decision.roic, formatPercent)
    case 'RoiicBelowWacc':
      return orDash(decision.roiic, formatPercent)
    case 'Dilution':
      return orDash(decision.dilution, (x) => formatSigned(x * PERCENT, '%', 1))
    case 'EarningsAnomaly':
      return decision.roic !== null && decision.normalisedRoic !== null && decision.normalisedRoic > 0
        ? `${formatNumber(decision.roic / decision.normalisedRoic, 1)}×`
        : '–'
  }
}

export function AssessmentCard({ ticker }: { ticker: string }) {
  const { data: assessment, isPending, isError } = useInstrumentAssessment(ticker)
  const decision = assessment?.latestDecision ?? null

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>Ocena algorytmu</CardTitle>
        <CardDescription>
          {decision
            ? `Raport ${decision.periodLabel}, opublikowany ${formatDateLong(decision.publicationDate)} · stan na dziś`
            : 'Bramka wejścia na dzisiejszych danych'}
        </CardDescription>
        {assessment && (
          <CardAction>
            <VerdictBadge decision={decision} />
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        {isPending && <Skeleton className="h-[280px] rounded-lg" />}
        {isError && !assessment && (
          <p className="text-sm text-destructive">
            Nie udało się policzyć oceny algorytmu. Odśwież stronę albo spróbuj za chwilę.
          </p>
        )}
        {assessment && decision && <AssessedContent decision={decision} assessment={assessment} />}
        {assessment && !decision && <NotAssessedContent assessment={assessment} />}
      </CardContent>
    </Card>
  )
}

function VerdictBadge({ decision }: { decision: AssessedDecision | null }) {
  if (!decision) return <Badge variant="outline">Poza oceną</Badge>
  return decision.gateReason === 'Passed' ? (
    <Badge variant="gain">Przechodzi bramkę</Badge>
  ) : (
    <Badge variant="outline">Nie przechodzi bramki</Badge>
  )
}

function AssessedContent({ decision, assessment }: { decision: AssessedDecision; assessment: InstrumentAssessment }) {
  const keyFacts = [
    { label: 'Zapas ROIC nad WACC', value: orDash(decision.headroom, (x) => formatSigned(x * PERCENT, '%', 0)) },
    { label: 'Konwersja gotówki', value: orDash(decision.cashConversion, (x) => `${formatNumber(x * PERCENT, 0)}%`) },
    {
      label: 'Beta w WACC',
      value: orDash(
        decision.leveredBeta,
        (x) => `${formatNumber(x, 2)}${decision.isFallbackBeta ? ' (z bety zastępczej 1,0)' : ''}`,
      ),
    },
    { label: 'Stopa wolna od ryzyka', value: formatPercent(decision.riskFreeRate) },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <div className="grid content-start gap-5">
        <ul className="grid gap-2.5 text-[13px]">
          {decision.conditions.map((x) => {
            const reason = x.reason as CheckedReason
            const status = STATUS_ICON[x.status]
            return (
              <li key={x.reason} className="grid grid-cols-[auto_1fr_auto] items-center gap-2.5">
                <status.icon className={cn('size-4', status.className)} aria-label={status.label} />
                <span className={cn(x.status === 'Skipped' && 'text-muted-foreground')}>{CONDITION_LABEL[reason]}</span>
                <span className="text-right text-muted-foreground tabular-nums">
                  {x.status === 'Skipped' ? 'pominięty' : conditionValue(reason, decision)}
                </span>
              </li>
            )
          })}
        </ul>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t pt-4 text-[13px]">
          {keyFacts.map((x) => (
            <div key={x.label}>
              <dt className="text-xs text-muted-foreground">{x.label}</dt>
              <dd className="font-medium tabular-nums">{x.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h3 className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          ROIC wobec WACC w czasie
        </h3>
        <AssessmentChart history={assessment.history} />
      </div>
    </div>
  )
}

function NotAssessedContent({ assessment }: { assessment: InstrumentAssessment }) {
  const text =
    assessment.status === 'Bank'
      ? BANK_TEXT
      : assessment.rejectionStage
        ? REJECTION_STAGE_TEXT[assessment.rejectionStage]
        : NO_DECISION_TEXT

  return (
    <div className="grid gap-1 text-sm">
      <p>{text}</p>
      {assessment.rejectionDetail && (
        <p className="text-xs text-muted-foreground">Szczegóły: {assessment.rejectionDetail}</p>
      )}
    </div>
  )
}
