export type Currency = {
  id: string
  ticker: string
  code: string
  name: string
  date: string | null
  rate: number | null
  previousRate: number | null
  recentRates: number[]
}
