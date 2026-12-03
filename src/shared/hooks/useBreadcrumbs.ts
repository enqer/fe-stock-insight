import { useMatches } from 'react-router-dom'

import type { RouteHandle } from '@/shared/types/route'

type Crumb = {
  title: string
  path: string
}

const hasCrumb = (handle: unknown): handle is RouteHandle =>
  typeof handle === 'object' && handle !== null && 'crumb' in handle

export function useBreadcrumbs(): Crumb[] {
  return useMatches().flatMap((x) => {
    if (!hasCrumb(x.handle)) return []

    const title = typeof x.handle.crumb === 'function' ? x.handle.crumb(x.params) : x.handle.crumb
    return [{ title, path: x.pathname }]
  })
}
