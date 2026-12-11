export const CHART_CLASS =
  'aspect-auto w-full text-[11px] [&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground'

export const CHART_MARGIN = { top: 8, right: 0, bottom: 0, left: 8 }

export const ACTIVE_DOT = { r: 4, fill: 'var(--card)', strokeWidth: 2 }

export const X_AXIS = { tickLine: false, axisLine: false, tickMargin: 8, minTickGap: 24 }

export const Y_AXIS = { orientation: 'right', tickLine: false, axisLine: false, width: 64, tickCount: 5 } as const

export const TOOLTIP_CURSOR = { strokeDasharray: '3 3' }

const PADDING_SHARE_OF_RANGE = 0.08
const PADDING_SHARE_OF_FLAT_VALUE = 0.02
const PADDING_WHEN_ALL_ZERO = 1

function domainPadding(min: number, max: number) {
  const range = max - min
  if (range > 0) return range * PADDING_SHARE_OF_RANGE
  if (max !== 0) return Math.abs(max) * PADDING_SHARE_OF_FLAT_VALUE
  return PADDING_WHEN_ALL_ZERO
}

export const paddedDomain = ([min, max]: readonly [number, number]): [number, number] => {
  const padding = domainPadding(min, max)
  return [Math.max(0, min - padding), max + padding]
}
