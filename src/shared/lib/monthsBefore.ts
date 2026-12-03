const MONTHS_PER_YEAR = 12

export function monthsBefore(date: string, months: number): string {
  const year = Number(date.slice(0, 4))
  const monthIndex = Number(date.slice(5, 7)) - 1
  const dayAndTime = date.slice(7)

  const monthsSinceYearZero = year * MONTHS_PER_YEAR + monthIndex - months
  const resultYear = Math.floor(monthsSinceYearZero / MONTHS_PER_YEAR)
  const resultMonth = (monthsSinceYearZero % MONTHS_PER_YEAR) + 1

  return `${resultYear}-${String(resultMonth).padStart(2, '0')}${dayAndTime}`
}
