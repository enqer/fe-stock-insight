import { useMatches } from 'react-router-dom'

import { usePortfolios } from '@/shared/hooks/usePortfolios'
import type { RouteHandle } from '@/shared/types/route'

type Crumb = {
  title: string
  path: string
}

const hasCrumb = (handle: unknown): handle is RouteHandle =>
  typeof handle === 'object' && handle !== null && 'crumb' in handle

export function useBreadcrumbs(): Crumb[] {
  const { data: portfolios = [] } = usePortfolios()

  return useMatches().flatMap((x) => {
    if (!hasCrumb(x.handle)) return []

    const title = typeof x.handle.crumb === 'function' ? x.handle.crumb(x.params, { portfolios }) : x.handle.crumb
    return [{ title, path: x.pathname }]
  })
}
