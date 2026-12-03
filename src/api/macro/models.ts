export type MacroIndicatorKind =
  | 'Inflation'
  | 'Production'
  | 'Rate'
  | 'Employment'
  | 'Growth'
  | 'Consumption'
  | 'Money'
  | 'Sentiment'
  | 'BalanceOfPayments'

export type MacroUnit = 'Percent' | 'Index' | 'PercentagePoint'

export const MACRO_KIND_LABEL: Record<MacroIndicatorKind, string> = {
  Inflation: 'Inflacja',
  Production: 'Produkcja',
  Rate: 'Stopy procentowe',
  Employment: 'Rynek pracy',
  Growth: 'Wzrost gospodarczy',
  Consumption: 'Konsumpcja',
  Money: 'Pieniądz',
  Sentiment: 'Nastroje',
  BalanceOfPayments: 'Bilans płatniczy',
}

export type MacroIndicator = {
  id: string
  country: string
  code: string
  name: string | null
  kind: MacroIndicatorKind | null
  unit: MacroUnit | null
  period: string | null
  value: number | null
  previousValue: number | null
  recentValues: number[]
}

export type MacroValue = {
  period: string
  value: number
}
