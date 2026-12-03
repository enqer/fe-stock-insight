import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Compass } from 'lucide-react'

import { APP } from '@/shared/config/app'
import { HELP_ITEM } from '@/shared/config/nav'
import { paths } from '@/shared/config/paths'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarRail,
  useSidebar,
} from '@/shared/components/ui/sidebar'
import { NavLinkItem, NavMain } from './NavMain'
import { NavUser } from './NavUser'

export function AppSidebar() {
  const { pathname } = useLocation()
  const { setOpenMobile } = useSidebar()

  useEffect(() => {
    setOpenMobile(false)
  }, [pathname, setOpenMobile])

  return (
    <Sidebar collapsible="icon" aria-label="Nawigacja główna">
      <SidebarHeader className="h-(--header-height) flex-row items-center border-b border-sidebar-border px-3 py-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
        <Link
          to={paths.dashboard}
          className="flex min-w-0 items-center gap-2.5 rounded-md outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <span className="grid size-[30px] shrink-0 place-items-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <Compass className="size-[18px]" strokeWidth={2} />
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block text-[15px] leading-5 font-semibold tracking-[-0.01em] text-sidebar-accent-foreground">
              {APP.name}
            </span>
            <span className="block truncate text-[11px] leading-[14px] text-sidebar-muted-foreground">
              {APP.tagline}
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="py-1.5">
        <NavMain />
      </SidebarContent>

      <SidebarFooter className="gap-1 border-t border-sidebar-border p-2">
        <SidebarMenu>
          <NavLinkItem item={HELP_ITEM} isActive={pathname === HELP_ITEM.path} />
        </SidebarMenu>
        <NavUser />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
