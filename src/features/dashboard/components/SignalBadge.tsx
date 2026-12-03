import { cn } from 'cn'
import type { Confidence, Signal } from '../types/dashboard.types'

const SIGNALS = {
  buy: { label: 'Kupuj', arrow: '▲', className: 'bg-gain-soft text-gain' },
  hold: { label: 'Trzymaj', arrow: '▬', className: 'bg-secondary text-secondary-foreground' },
  sell: { label: 'Sprzedaj', arrow: '▼', className: 'bg-loss-soft text-loss' },
} as const satisfies Record<Signal, unknown>

type SignalBadgeProps = {
  signal: Signal
  confidence?: Confidence
  className?: string
}

export function SignalBadge({ signal, confidence, className }: SignalBadgeProps) {
  const signalStyle = SIGNALS[signal]

  return (
    <span
      title={confidence ? `Pewność sygnału ${confidence}/5` : undefined}
      className={cn(
        'inline-flex h-[22px] items-center gap-1.5 rounded-sm px-2 text-[11px] leading-4 font-semibold tracking-[0.04em] whitespace-nowrap uppercase',
        signalStyle.className,
        className,
      )}
    >
      <span aria-hidden="true">{signalStyle.arrow}</span>
      {signalStyle.label}
      {confidence && (
        <span role="img" aria-label={`pewność ${confidence} z 5`} className="inline-flex gap-0.5">
          {[1, 2, 3, 4, 5].map((x) => (
            <i key={x} className={cn('h-2.5 w-1 rounded-[1px] bg-current', x > confidence && 'opacity-25')} />
          ))}
        </span>
      )}
    </span>
  )
}
