import { Fragment, useLayoutEffect, useMemo, useRef } from 'react'
import { cn } from 'cn'

import type { QuarterlyStatement } from '@/api/instruments/models'
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table'
import {
  displayedDirection,
  formatDateShort,
  formatNumber,
  orDash,
  formatSigned,
  type Direction,
} from '@/shared/lib/format'
import type { StatementSection } from '../config/statementSections'
import { itemChangePercent, MONTHS_PER_QUARTER, periodMonth, type StatementChange } from '../utils/statementChange'

type StatementRow = StatementSection['rows'][number]

const CHANGE_FRACTION_DIGITS = 1

const CHANGE_TONE_CLASS: Record<Direction, string | undefined> = {
  up: 'text-gain',
  down: 'text-loss',
  flat: undefined,
}

function quarterLabel(period: string) {
  const year = period.slice(0, 4)
  const quarterEndMonth = Number(period.slice(5, 7))
  return `Q${quarterEndMonth / MONTHS_PER_QUARTER} ${year}`
}

const stickyLabelClass = 'sticky left-0 z-10 bg-card'
const stickyHeaderClass = 'sticky top-0 z-20 bg-card'

type StatementsTableProps = {
  statements: QuarterlyStatement[]
  sections: StatementSection[]
  changes: readonly StatementChange[]
}

export function StatementsTable({ statements, sections, changes }: StatementsTableProps) {
  const quartersOldestFirst = useMemo(() => [...statements].reverse(), [statements])
  const statementsByMonth = useMemo(() => new Map(statements.map((x) => [periodMonth(x.period), x])), [statements])
  const scrollerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollLeft = scrollerRef.current.scrollWidth
  }, [quartersOldestFirst])

  return (
    <div ref={scrollerRef} className="max-h-[75vh] overflow-auto">
      <table className="w-full text-sm">
        <TableHeader>
          <TableRow>
            <TableHead className={cn(stickyHeaderClass, 'left-0 z-30 min-w-64')}>Pozycja</TableHead>
            {quartersOldestFirst.map((x) => (
              <TableHead key={x.period} className={cn(stickyHeaderClass, 'text-right whitespace-nowrap')}>
                <div>{quarterLabel(x.period)}</div>
                <div className="text-[11px] font-normal text-muted-foreground">
                  {orDash(x.publishedAt, formatDateShort)}
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {sections.map((x) => (
            <Fragment key={x.title}>
              <SectionTitleRow title={x.title} columnCount={statements.length} />
              {x.rows.map((y) => (
                <Fragment key={`${x.title}-${y.key}`}>
                  <ItemValuesRow row={y} quarters={quartersOldestFirst} />
                  {changes.map((change) => (
                    <ItemChangeRow
                      key={change.id}
                      row={y}
                      change={change}
                      quarters={quartersOldestFirst}
                      statementsByMonth={statementsByMonth}
                    />
                  ))}
                </Fragment>
              ))}
            </Fragment>
          ))}
        </TableBody>
      </table>
    </div>
  )
}

function SectionTitleRow({ title, columnCount }: { title: string; columnCount: number }) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell
        className={cn(stickyLabelClass, 'pt-5 text-xs font-medium tracking-[0.04em] text-muted-foreground uppercase')}
      >
        {title}
      </TableCell>
      <TableCell colSpan={columnCount} />
    </TableRow>
  )
}

function ItemValuesRow({ row, quarters }: { row: StatementRow; quarters: QuarterlyStatement[] }) {
  return (
    <TableRow>
      <TableCell className={cn(stickyLabelClass, row.nested ? 'pl-6 text-muted-foreground' : 'font-medium')}>
        {row.label}
      </TableCell>
      {quarters.map((x) => (
        <TableCell key={x.period} className="text-right whitespace-nowrap tabular-nums">
          {orDash(x.items[row.key], (amount) => formatNumber(amount, 0))}
        </TableCell>
      ))}
    </TableRow>
  )
}

type ItemChangeRowProps = {
  row: StatementRow
  change: StatementChange
  quarters: QuarterlyStatement[]
  statementsByMonth: ReadonlyMap<string, QuarterlyStatement>
}

function ItemChangeRow({ row, change, quarters, statementsByMonth }: ItemChangeRowProps) {
  return (
    <TableRow className="border-0 text-xs text-muted-foreground">
      <TableCell className={cn(stickyLabelClass, 'py-0.5', row.nested ? 'pl-10' : 'pl-6')}>
        dynamika {change.label}
      </TableCell>
      {quarters.map((x) => (
        <ChangeCell
          key={x.period}
          changePercent={itemChangePercent(statementsByMonth, x, row.key, change.quartersBack)}
        />
      ))}
    </TableRow>
  )
}

function changeToneClass(changePercent: number | undefined) {
  if (changePercent === undefined) return undefined
  return CHANGE_TONE_CLASS[displayedDirection(changePercent, CHANGE_FRACTION_DIGITS)]
}

function ChangeCell({ changePercent }: { changePercent: number | undefined }) {
  return (
    <TableCell className={cn('py-0.5 text-right whitespace-nowrap tabular-nums', changeToneClass(changePercent))}>
      {orDash(changePercent, (percent) => formatSigned(percent, '%', CHANGE_FRACTION_DIGITS))}
    </TableCell>
  )
}
