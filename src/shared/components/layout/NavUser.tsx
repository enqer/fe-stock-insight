import { Link } from 'react-router-dom'
import { ChevronsUpDown, Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'

import { ACCOUNT_ITEMS } from '@/shared/config/nav'
import { CURRENT_USER } from '@/shared/mocks/currentUser'
import { useTheme, type Theme } from '@/shared/theme'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/shared/components/ui/sidebar'

const THEME_OPTIONS: { value: Theme; label: string; icon: LucideIcon }[] = [
  { value: 'light', label: 'Jasny', icon: Sun },
  { value: 'dark', label: 'Ciemny', icon: Moon },
  { value: 'system', label: 'Systemowy', icon: Monitor },
]

function menuSide(isMobile: boolean, sidebarState: 'expanded' | 'collapsed'): 'bottom' | 'right' | 'top' {
  if (isMobile) return 'bottom'
  if (sidebarState === 'collapsed') return 'right'
  return 'top'
}

export function NavUser() {
  const { isMobile, state } = useSidebar()
  const { theme, setTheme } = useTheme()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<SidebarMenuButton size="lg" className="gap-2.5 p-1.5 data-popup-open:bg-sidebar-accent" />}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground">
              {CURRENT_USER.initials}
            </span>
            <span className="grid min-w-0 flex-1 leading-4">
              <b className="truncate text-[13px] font-semibold text-sidebar-accent-foreground">{CURRENT_USER.name}</b>
              <small className="truncate text-xs text-sidebar-muted-foreground">{CURRENT_USER.plan}</small>
            </span>
            <ChevronsUpDown className="ml-auto size-3.5! text-sidebar-muted-foreground" />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            side={menuSide(isMobile, state)}
            align="end"
            sideOffset={4}
            className="w-(--anchor-width) min-w-56"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2 pt-2 pb-1.5 text-xs font-normal">
                <b className="block text-[13px] font-semibold text-foreground">{CURRENT_USER.name}</b>
                {CURRENT_USER.email}
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {ACCOUNT_ITEMS.map((x) => (
                <DropdownMenuItem key={x.path} render={<Link to={x.path} />}>
                  <x.icon />
                  {x.title}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Motyw</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={theme} onValueChange={(value) => setTheme(value as Theme)}>
                {THEME_OPTIONS.map((x) => (
                  <DropdownMenuRadioItem key={x.value} value={x.value}>
                    <x.icon />
                    {x.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
