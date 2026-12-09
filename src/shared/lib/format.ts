const LOCALE = 'pl-PL'
const MINUS = '−'

const numberFormat = (minimumFractionDigits: number, maximumFractionDigits = minimumFractionDigits) =>
  new Intl.NumberFormat(LOCALE, { useGrouping: 'always', minimumFractionDigits, maximumFractionDigits })

const NUMBER_FORMATS = { 0: numberFormat(0), 1: numberFormat(1), 2: numberFormat(2) } as const

export type FractionDigits = keyof typeof NUMBER_FORMATS

export const formatNumber = (value: number, fractionDigits: FractionDigits = 2) =>
  NUMBER_FORMATS[fractionDigits].format(value)

const priceFormat = numberFormat(2, 4)

export const formatPrice = (value: number) => priceFormat.format(value)

const rateFormat = numberFormat(2, 6)

export const formatRate = (value: number) => rateFormat.format(value)

const upToTwoDecimalsFormat = numberFormat(0, 2)

export const formatUpToTwoDecimals = (value: number) => upToTwoDecimalsFormat.format(value)

const quantityFormat = numberFormat(0, 6)

export const formatQuantity = (value: number) => quantityFormat.format(value)

export type Direction = 'up' | 'down' | 'flat'

export function displayedDirection(value: number, fractionDigits: number): Direction {
  const displayedValue = Number(value.toFixed(fractionDigits))
  if (displayedValue > 0) return 'up'
  if (displayedValue < 0) return 'down'
  return 'flat'
}

const SIGN_SYMBOL: Record<Direction, string> = { up: '+', down: MINUS, flat: '' }

const signSymbol = (value: number, fractionDigits: number) => SIGN_SYMBOL[displayedDirection(value, fractionDigits)]

export const formatSigned = (value: number, suffix: string, fractionDigits: FractionDigits = 2) =>
  `${signSymbol(value, fractionDigits)}${formatNumber(Math.abs(value), fractionDigits)}${suffix}`

export const formatSignedUpToTwoDecimals = (value: number, suffix = '') =>
  `${signSymbol(value, 2)}${formatUpToTwoDecimals(Math.abs(value))}${suffix}`

const plnFormat = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'PLN', useGrouping: 'always' })

export const formatPln = (value: number) => plnFormat.format(value)

export const formatSentenceCase = (text: string) => text.charAt(0) + text.slice(1).toLocaleLowerCase(LOCALE)

export const formatCapitalized = (text: string) => text.charAt(0).toLocaleUpperCase(LOCALE) + text.slice(1)

const dateShortFormat = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short', timeZone: 'UTC' })
const dateLongFormat = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
const dateFullFormat = new Intl.DateTimeFormat(LOCALE, {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export const formatDateShort = (date: string) => dateShortFormat.format(new Date(date))

const monthShortFormat = new Intl.DateTimeFormat(LOCALE, { month: 'short', timeZone: 'UTC' })

export const formatMonthShort = (date: string) => monthShortFormat.format(new Date(date))

const monthYearFormat = new Intl.DateTimeFormat(LOCALE, { month: 'long', year: 'numeric', timeZone: 'UTC' })

export const formatMonthYear = (date: string) => monthYearFormat.format(new Date(date))

export const formatDateLong = (date: string) => dateLongFormat.format(new Date(date))

export const formatDateFull = (date: Date) => {
  const formatted = dateFullFormat.format(date)
  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

export const orDash = <T>(value: T | null | undefined, format: (value: T) => string) =>
  value === null || value === undefined ? '–' : format(value)
