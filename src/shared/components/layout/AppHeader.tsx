import { SidebarTrigger } from '@/shared/components/ui/sidebar'
import { AppBreadcrumb } from './AppBreadcrumb'
import { MarketStatus } from './MarketStatus'
import { SearchCommand } from './SearchCommand'

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-(--header-height) shrink-0 items-center gap-3 border-b bg-background px-4 md:gap-4 md:px-6">
      <SidebarTrigger className="-ml-1.5" />
      <AppBreadcrumb />
      <div className="ml-auto flex items-center gap-3 md:gap-4">
        <SearchCommand />
        <MarketStatus />
      </div>
    </header>
  )
}
