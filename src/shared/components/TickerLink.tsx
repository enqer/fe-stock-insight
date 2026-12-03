import { Link } from 'react-router-dom'

import { Badge } from '@/shared/components/ui/badge'
import { paths } from '@/shared/config/paths'

export function TickerLink({ ticker }: { ticker: string }) {
  return (
    <Link to={paths.instruments.detail(ticker)} onClick={(event) => event.stopPropagation()}>
      <Badge variant="outline">{ticker}</Badge>
    </Link>
  )
}
