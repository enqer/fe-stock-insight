import { monthsBefore } from './monthsBefore'

export function sliceFromMonthsBefore<T>(points: T[], dateOf: (point: T) => string, months: number | undefined): T[] {
  const last = points.at(-1)
  if (!last || months === undefined) return points

  const cutoff = monthsBefore(dateOf(last), months)
  const lastIndexAtOrBeforeCutoff = points.findLastIndex((x) => dateOf(x) <= cutoff)
  const startIndex = lastIndexAtOrBeforeCutoff === -1 ? 0 : lastIndexAtOrBeforeCutoff
  return points.slice(startIndex)
}
