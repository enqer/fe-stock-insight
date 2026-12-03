import type { MacroValue } from '@/api/macro/models'
import { sliceFromMonthsBefore } from '@/shared/lib/sliceFromMonthsBefore'

export const MACRO_RANGES = ['1R', '3L', '5L', 'Maks'] as const
export type MacroRange = (typeof MACRO_RANGES)[number]

const RANGE_MONTHS: Record<Exclude<MacroRange, 'Maks'>, number> = { '1R': 12, '3L': 36, '5L': 60 }

export const sliceMacroValues = (values: MacroValue[], range: MacroRange) =>
  sliceFromMonthsBefore(values, (x) => x.period.slice(0, 7), range === 'Maks' ? undefined : RANGE_MONTHS[range])
