import { Link, Navigate } from 'react-router-dom'
import { Briefcase } from 'lucide-react'

import { buttonVariants } from '@/shared/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/components/ui/empty'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { paths } from '@/shared/config/paths'
import { usePortfolios } from '@/shared/hooks/usePortfolios'

export function PortfoliosPage() {
  const { data: portfolios, isPending, isError } = usePortfolios()

  if (isPending) return <Skeleton className="h-48 rounded-lg" />
  if (portfolios?.length) return <Navigate to={paths.portfolios.detail(portfolios[0].id)} replace />

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Briefcase />
        </EmptyMedia>
        <EmptyTitle>{isError ? 'Nie udało się pobrać portfeli' : 'Nie masz jeszcze portfela'}</EmptyTitle>
        <EmptyDescription>
          {isError
            ? 'Odśwież stronę albo spróbuj ponownie za chwilę.'
            : 'Załóż portfel i zapisuj w nim wpłaty oraz transakcje, żeby śledzić jego wartość.'}
        </EmptyDescription>
      </EmptyHeader>
      {!isError && (
        <EmptyContent className="flex-row justify-center">
          <Link to={paths.portfolios.create} className={buttonVariants()}>
            Nowy portfel
          </Link>
        </EmptyContent>
      )}
    </Empty>
  )
}
