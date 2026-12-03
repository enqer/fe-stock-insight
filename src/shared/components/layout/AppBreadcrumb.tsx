import { Fragment } from 'react'
import { Link } from 'react-router-dom'

import { APP } from '@/shared/config/app'
import { paths } from '@/shared/config/paths'
import { useBreadcrumbs } from '@/shared/hooks/useBreadcrumbs'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb'

export function AppBreadcrumb() {
  const pageCrumbs = useBreadcrumbs()
  const crumbs = [{ title: APP.name, path: paths.dashboard }, ...pageCrumbs]
  const pageTitle = pageCrumbs.at(-1)?.title
  const documentTitle = pageTitle ? `${pageTitle} · ${APP.name}` : APP.name

  return (
    <Breadcrumb className="min-w-0">
      <title>{documentTitle}</title>
      <BreadcrumbList className="flex-nowrap gap-1.5 text-[13px]">
        {crumbs.map((x, i) => {
          const isLast = i === crumbs.length - 1
          return (
            <Fragment key={i}>
              {i > 0 && <BreadcrumbSeparator className="hidden sm:block [&>svg]:size-3" />}
              <BreadcrumbItem className={isLast ? 'min-w-0' : 'hidden sm:inline-flex'}>
                {isLast ? (
                  <BreadcrumbPage className="truncate font-semibold">{x.title}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link to={x.path} />}>{x.title}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
