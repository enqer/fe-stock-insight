import { MACRO_KIND_LABEL, type MacroIndicator, type MacroUnit } from '@/api/macro/models'
import { createDataTableColumnHelper } from '@/shared/components/data-table'
import { Sparkline } from '@/shared/components/Sparkline'
import { Badge } from '@/shared/components/ui/badge'
import { formatMonthYear, orDash, formatSignedUpToTwoDecimals } from '@/shared/lib/format'
import { formatMacroValue } from '@/shared/lib/formatMacroValue'

const CHANGE_SUFFIX: Record<MacroUnit, string> = { Percent: ' pp', PercentagePoint: ' pp', Index: ' pkt' }

const changeSincePrevious = (indicator: MacroIndicator) =>
  indicator.value !== null && indicator.previousValue !== null ? indicator.value - indicator.previousValue : undefined

const helper = createDataTableColumnHelper<MacroIndicator>()

export const macroIndicatorColumns = helper.columns([
  helper.accessor('code', {
    header: 'Kod',
    cell: (info) => <Badge variant="outline">{info.getValue()}</Badge>,
    meta: { className: 'font-mono' },
  }),
  helper.accessor((x) => x.name ?? undefined, {
    id: 'name',
    sortUndefined: 'last',
    header: 'Nazwa',
    cell: (info) => info.getValue() ?? <span className="text-muted-foreground">brak opisu</span>,
  }),
  helper.accessor((x) => (x.kind ? MACRO_KIND_LABEL[x.kind] : undefined), {
    id: 'kind',
    sortUndefined: 'last',
    header: 'Rodzaj',
    enableGlobalFilter: false,
    cell: (info) => info.getValue() ?? '–',
  }),
  helper.accessor((x) => x.value ?? undefined, {
    id: 'value',
    sortUndefined: 'last',
    header: 'Ostatnia wartość',
    enableGlobalFilter: false,
    meta: { align: 'end' },
    cell: (info) => orDash(info.getValue(), (value) => formatMacroValue(value, info.row.original.unit)),
  }),
  helper.accessor(changeSincePrevious, {
    id: 'change',
    sortUndefined: 'last',
    header: 'Zmiana',
    enableGlobalFilter: false,
    meta: { align: 'end', className: 'text-muted-foreground' },
    cell: (info) => {
      const unit = info.row.original.unit
      const changeSuffix = unit ? CHANGE_SUFFIX[unit] : ''
      return orDash(info.getValue(), (value) => formatSignedUpToTwoDecimals(value, changeSuffix))
    },
  }),
  helper.display({
    id: 'trend',
    header: 'Ostatni rok',
    cell: (info) => <Sparkline data={info.row.original.recentValues} colorByTrend={false} />,
  }),
  helper.accessor((x) => x.period ?? undefined, {
    id: 'period',
    sortUndefined: 'last',
    header: 'Okres',
    enableGlobalFilter: false,
    meta: { className: 'whitespace-nowrap' },
    cell: (info) => orDash(info.getValue(), formatMonthYear),
  }),
])
