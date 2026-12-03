type TickerMarkProps = {
  ticker: string
  title: string
  subtitle: string
}

export function TickerMark({ ticker, title, subtitle }: TickerMarkProps) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <span className="grid size-7 shrink-0 place-items-center rounded-sm bg-secondary font-mono text-[10px] leading-none font-semibold text-secondary-foreground">
        {ticker.slice(0, 3)}
      </span>
      <div className="min-w-0">
        <b className="block truncate font-semibold">{title}</b>
        <small className="block truncate text-xs text-muted-foreground">{subtitle}</small>
      </div>
    </div>
  )
}
