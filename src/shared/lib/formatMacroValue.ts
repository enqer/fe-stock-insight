import type { MacroUnit } from '@/api/macro/models'
import { formatUpToTwoDecimals } from '@/shared/lib/format'

const UNIT_SUFFIX: Record<MacroUnit, string> = { Percent: '%', PercentagePoint: ' pp', Index: '' }

export const formatMacroValue = (value: number, unit: MacroUnit | null) =>
  `${formatUpToTwoDecimals(value)}${unit ? UNIT_SUFFIX[unit] : ''}`
