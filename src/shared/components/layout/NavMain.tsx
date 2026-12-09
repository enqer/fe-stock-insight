import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

import { cn } from 'cn'
import { NAV_GROUPS, withPortfolios, type NavItem } from '@/shared/config/nav'
import { usePortfolios } from '@/shared/hooks/usePortfolios'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/shared/components/ui/collapsible'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/shared/components/ui/sidebar'

const navButtonClass = 'h-9 gap-2.5 px-2.5 text-[13px] font-medium text-sidebar-foreground data-active:font-semibold'

function ActiveMarker({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('absolute top-2 bottom-2 -left-2 w-[3px] rounded-r-sm bg-sidebar-primary', className)}
    />
  )
}

export function NavLinkItem({ item, isActive }: { item: NavItem; isActive: boolean }) {
  return (
    <SidebarMenuItem>
      {isActive && <ActiveMarker />}
      <SidebarMenuButton
        tooltip={item.title}
        isActive={isActive}
        className={navButtonClass}
        render={<Link to={item.path} />}
      >
        <item.icon />
        <span>{item.title}</span>
        <NavItemCount item={item} />
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

function NavItemCount({ item }: { item: NavItem }) {
  return (
    item.count && (
      <span className="ml-auto text-xs font-medium text-sidebar-muted-foreground tabular-nums">{item.count}</span>
    )
  )
}

function useOpenWhenChildBecomesActive(hasActiveChild: boolean) {
  const [isOpen, setIsOpen] = useState(hasActiveChild)
  const [previousHasActiveChild, setPreviousHasActiveChild] = useState(hasActiveChild)

  if (hasActiveChild !== previousHasActiveChild) {
    setPreviousHasActiveChild(hasActiveChild)
    if (hasActiveChild) setIsOpen(true)
  }

  return [isOpen, setIsOpen] as const
}

function NavCollapsibleItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const { state, isMobile } = useSidebar()
  const subItems = item.children ?? []
  const hasActiveChild = pathname.startsWith(`${item.path}/`)
  const [isOpen, setIsOpen] = useOpenWhenChildBecomesActive(hasActiveChild)

  if (state === 'collapsed' && !isMobile) {
    return <NavLinkItem item={item} isActive={hasActiveChild} />
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} render={<SidebarMenuItem />}>
      <CollapsibleTrigger render={<SidebarMenuButton tooltip={item.title} className={navButtonClass} />}>
        <item.icon />
        <span className={cn('truncate', hasActiveChild && 'text-sidebar-accent-foreground')}>{item.title}</span>
        <NavItemCount item={item} />
        <ChevronRight
          className={cn(
            'size-3.5! text-sidebar-muted-foreground transition-transform duration-150',
            !item.count && 'ml-auto',
            isOpen && 'rotate-90',
          )}
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <SidebarMenuSub className="mt-0.5 mb-1 gap-0.5">
          {subItems.map((x) => {
            const isActive = x.path === pathname
            return (
              <SidebarMenuSubItem key={x.path}>
                {isActive && <ActiveMarker className="-left-2.5" />}
                <SidebarMenuSubButton
                  isActive={isActive}
                  className="h-[30px] text-[13px] data-active:font-semibold"
                  render={<Link to={x.path} />}
                >
                  <span>{x.title}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            )
          })}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function NavMain() {
  const { pathname } = useLocation()
  const { data: portfolios } = usePortfolios()
  const groups = portfolios ? withPortfolios(NAV_GROUPS, portfolios) : NAV_GROUPS

  return groups.map((x) => (
    <SidebarGroup key={x.label} className="px-2 py-1.5">
      <SidebarGroupLabel className="mx-0 mt-1 mb-1 h-6 text-[11px] font-medium tracking-[0.04em] text-sidebar-muted-foreground uppercase">
        {x.label}
      </SidebarGroupLabel>
      <SidebarMenu className="gap-0.5">
        {x.items.map((y) => {
          if (y.children?.length) {
            return <NavCollapsibleItem key={y.path} item={y} pathname={pathname} />
          }
          return <NavLinkItem key={y.path} item={y} isActive={y.path === pathname} />
        })}
      </SidebarMenu>
    </SidebarGroup>
  ))
}
