import type { QuarterlyStatement } from '@/api/instruments/models'
import { monthsBefore } from '@/shared/lib/monthsBefore'

export const STATEMENT_CHANGES = [
  { id: 'quarterOverQuarter', label: 'k/k', quartersBack: 1 },
  { id: 'yearOverYear', label: 'r/r', quartersBack: 4 },
] as const

export const MONTHS_PER_QUARTER = 3

export type StatementChange = (typeof STATEMENT_CHANGES)[number]
export type ChangeId = StatementChange['id']

export const periodMonth = (period: string) => period.slice(0, 7)

function comparableChangePercent(base: number | undefined, current: number | undefined): number | undefined {
  if (current === undefined || base === undefined) return undefined
  if (base === 0) return current === 0 ? 0 : undefined
  if (current / base < 0) return undefined
  return ((current - base) / Math.abs(base)) * 100
}

export function itemChangePercent(
  statementsByMonth: ReadonlyMap<string, QuarterlyStatement>,
  statement: QuarterlyStatement,
  key: string,
  quartersBack: number,
): number | undefined {
  return comparableChangePercent(
    statementsByMonth.get(periodMonth(monthsBefore(statement.period, MONTHS_PER_QUARTER * quartersBack)))?.items[key],
    statement.items[key],
  )
}
