import { cn } from 'cn'
import { displayedDirection, formatSigned } from '@/shared/lib/format'

type DeltaProps = {
  value: number
  suffix?: string
  pill?: boolean
}

const DIRECTION = {
  up: { arrow: '▲', label: 'wzrost', toneClass: 'text-gain', pillClass: 'bg-gain-soft' },
  down: { arrow: '▼', label: 'spadek', toneClass: 'text-loss', pillClass: 'bg-loss-soft' },
  flat: { arrow: '•', label: 'bez zmian', toneClass: 'text-muted-foreground', pillClass: 'bg-muted' },
} as const

const DELTA_FRACTION_DIGITS = 2

export function Delta({ value, suffix = '%', pill = false }: DeltaProps) {
  const directionStyle = DIRECTION[displayedDirection(value, DELTA_FRACTION_DIGITS)]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 text-[13px] leading-5 font-medium tabular-nums',
        directionStyle.toneClass,
        pill && ['rounded-sm px-1.5', directionStyle.pillClass],
      )}
    >
      <span aria-hidden="true" className="text-[9px]">
        {directionStyle.arrow}
      </span>
      <span>{formatSigned(value, suffix, DELTA_FRACTION_DIGITS)}</span>
      <span className="sr-only"> {directionStyle.label}</span>
    </span>
  )
}
