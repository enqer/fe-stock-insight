import { formatMonthShort } from './format'

const DAY_MILLISECONDS = 86_400_000
const MAX_DAYS_WITH_MONTH_TICKS = 366

const yearOf = (date: string) => date.slice(0, 4)
const yearMonthOf = (date: string) => date.slice(0, 7)
const isJanuary = (date: string) => date.slice(5, 7) === '01'

function spanInDays(dates: string[]) {
  if (dates.length < 2) return 0
  return (Date.parse(dates.at(-1)!) - Date.parse(dates[0])) / DAY_MILLISECONDS
}

export function dateAxis(dates: string[]) {
  const ticksByYear = spanInDays(dates) > MAX_DAYS_WITH_MONTH_TICKS
  const tickBucketOf = ticksByYear ? yearOf : yearMonthOf
  const ticks = dates.filter((x, i) => i > 0 && tickBucketOf(x) !== tickBucketOf(dates[i - 1]))

  const format = (date: string) => {
    if (ticksByYear || isJanuary(date)) return yearOf(date)
    return formatMonthShort(date)
  }

  return { ticks, format }
}
