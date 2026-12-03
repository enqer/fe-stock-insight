import { Construction } from 'lucide-react'

import { useBreadcrumbs } from '@/shared/hooks/useBreadcrumbs'
import { PageHeader } from '@/shared/components/PageHeader'
import { Card } from '@/shared/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/shared/components/ui/empty'

export function PlaceholderPage() {
  const crumbs = useBreadcrumbs()
  const title = crumbs.at(-1)?.title ?? 'Widok'
  const section = crumbs.at(-2)?.title

  return (
    <>
      <PageHeader title={title} description={section} />
      <Card>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Construction />
            </EmptyMedia>
            <EmptyTitle>Widok w przygotowaniu</EmptyTitle>
            <EmptyDescription>Ta sekcja ma już miejsce w nawigacji, ale nie ma jeszcze treści.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Card>
    </>
  )
}
