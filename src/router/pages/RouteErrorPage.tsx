import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { TriangleAlert } from 'lucide-react'

import { Button, buttonVariants } from '@/shared/components/ui/button'
import { paths } from '@/shared/config/paths'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/components/ui/empty'

function errorDetail(error: unknown) {
  if (isRouteErrorResponse(error)) return `${error.status} ${error.statusText}`
  if (error instanceof Error) return error.message
  return undefined
}

export function RouteErrorPage() {
  const error = useRouteError()
  const detail = errorDetail(error)

  return (
    <div className="grid min-h-svh place-items-center bg-background p-6">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <TriangleAlert />
          </EmptyMedia>
          <EmptyTitle>Coś poszło nie tak</EmptyTitle>
          <EmptyDescription>
            Widok nie mógł się wyświetlić. Odśwież stronę albo wróć do dashboardu.
            {import.meta.env.DEV && detail && <code className="mt-2 block font-mono text-xs">{detail}</code>}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row justify-center">
          <Button variant="outline" onClick={() => window.location.reload()}>
            Odśwież
          </Button>
          <a href={paths.dashboard} className={buttonVariants()}>
            Wróć do dashboardu
          </a>
        </EmptyContent>
      </Empty>
    </div>
  )
}
