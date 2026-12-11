import type { ColumnVisibilityState } from '@tanstack/react-table'

import type { ScreenerCompany, ScreenerVerdict } from '@/api/screener/models'
import { createDataTableColumnHelper } from '@/shared/components/data-table'
import { TickerLink } from '@/shared/components/TickerLink'
import { Badge } from '@/shared/components/ui/badge'
import { WatchButton } from '@/shared/components/WatchButton'
import { GATE_REASON_DESCRIPTION, GATE_REASON_LABEL, OUTSIDE_MODEL_DESCRIPTION } from '@/shared/config/gateReasons'
import { displayedDirection, formatNumber, formatSigned } from '@/shared/lib/format'
import { SCREENER_METRICS, type ScreenerGroup } from '../config/screenerMetrics'
import { isRangeSet, type MetricRanges } from '../utils/screenerFilter'
import { Hint } from './Hint'

export type ScreenerRow = ScreenerCompany & { id: string; verdict: ScreenerVerdict | null | undefined }

const SIGNED_TONE = { up: 'text-gain', down: 'text-loss', flat: undefined } as const

const helper = createDataTableColumnHelper<ScreenerRow>()

export const screenerColumns = helper.columns([
  helper.accessor((x) => `${x.ticker} ${x.name}`, {
    id: 'company',
    header: 'Spółka',
    meta: { className: 'w-full max-w-0 min-w-28' },
    cell: (info) => {
      const { ticker, name } = info.row.original
      return (
        <div className="flex items-center gap-1.5">
          <WatchButton ticker={ticker} />
          <TickerLink ticker={ticker} />
          <span className="min-w-0 truncate" title={name}>
            {name}
          </span>
        </div>
      )
    },
  }),
  ...SCREENER_METRICS.map(({ key, label, unit, fractionDigits = 2, format, displayDivisor = 1, signed = false }) =>
    helper.accessor((x) => x[key] ?? undefined, {
      id: key,
      sortUndefined: 'last',
      header: unit ? `${label} (${unit})` : label,
      enableGlobalFilter: false,
      meta: { align: 'end', className: 'whitespace-normal tabular-nums' },
      cell: (info) => {
        const value = info.getValue()
        if (value === undefined) return '–'
        const displayedValue = value / displayDivisor
        if (format) return format(displayedValue)
        if (!signed) return formatNumber(displayedValue, fractionDigits)
        return (
          <span className={SIGNED_TONE[displayedDirection(displayedValue, fractionDigits)]}>
            {formatSigned(displayedValue, '', fractionDigits)}
          </span>
        )
      },
    }),
  ),
  helper.accessor((x) => (x.verdict ? (x.verdict.gateReason === 'Passed' ? 0 : 1) : undefined), {
    id: 'verdict',
    sortUndefined: 'last',
    sortDescFirst: false,
    header: 'Bramka',
    enableGlobalFilter: false,
    cell: (info) => {
      const verdict = info.row.original.verdict
      if (verdict === undefined) return '–'
      if (verdict === null) {
        return (
          <Hint text={OUTSIDE_MODEL_DESCRIPTION}>
            <span className="text-xs text-muted-foreground">Poza modelem</span>
          </Hint>
        )
      }
      if (verdict.gateReason === 'Passed') {
        return (
          <Hint text={GATE_REASON_DESCRIPTION.Passed}>
            <Badge variant="gain">{GATE_REASON_LABEL.Passed}</Badge>
          </Hint>
        )
      }
      return (
        <Hint text={GATE_REASON_DESCRIPTION[verdict.gateReason]}>
          <span className="text-xs text-muted-foreground">{GATE_REASON_LABEL[verdict.gateReason]}</span>
        </Hint>
      )
    },
  }),
])

export const screenerColumnVisibility = (view: ScreenerGroup, ranges: MetricRanges): ColumnVisibilityState =>
  Object.fromEntries(SCREENER_METRICS.map((x) => [x.key, x.group === view || isRangeSet(ranges[x.key])]))
