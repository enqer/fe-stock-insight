import { useEffect, useState } from 'react'

import { cn } from 'cn'

const warsawClock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Europe/Warsaw',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

const SESSION_OPEN_MINUTES = 9 * 60
const SESSION_CLOSE_MINUTES = 17 * 60 + 5
const STATUS_REFRESH_MILLISECONDS = 30_000

function marketStatusAt(now: Date) {
  const parts = Object.fromEntries(warsawClock.formatToParts(now).map((x) => [x.type, x.value]))
  const minutesOfDay = Number(parts.hour) * 60 + Number(parts.minute)
  const isWeekend = parts.weekday === 'Sat' || parts.weekday === 'Sun'
  return {
    isOpen: !isWeekend && minutesOfDay >= SESSION_OPEN_MINUTES && minutesOfDay < SESSION_CLOSE_MINUTES,
    time: `${parts.hour}:${parts.minute}`,
  }
}

export function MarketStatus() {
  const [marketStatus, setMarketStatus] = useState(() => marketStatusAt(new Date()))

  useEffect(() => {
    const intervalId = window.setInterval(
      () => setMarketStatus(marketStatusAt(new Date())),
      STATUS_REFRESH_MILLISECONDS,
    )
    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <span className="hidden items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground lg:inline-flex">
      <i
        aria-hidden="true"
        className={cn('size-2 rounded-full', marketStatus.isOpen ? 'bg-gain' : 'bg-muted-foreground')}
      />
      GPW {marketStatus.isOpen ? 'otwarta' : 'zamknięta'} · <span className="tabular-nums">{marketStatus.time}</span>
    </span>
  )
}
