import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

import { buttonVariants } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { paths } from '@/shared/config/paths'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/components/ui/empty'

export function NotFoundPage() {
  return (
    <Card className="h-full">
      <Empty>
        <EmptyHeader>
          <EmptyMedia className="size-16" variant="icon">
            <Compass className="size-6" />
          </EmptyMedia>
          <EmptyTitle className="text-2xl">Nie ma takiej strony</EmptyTitle>
          <EmptyDescription>Adres jest nieprawidłowy albo widok został przeniesiony.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link to={paths.dashboard} className={buttonVariants()}>
            Wróć do dashboardu
          </Link>
        </EmptyContent>
      </Empty>
    </Card>
  )
}
