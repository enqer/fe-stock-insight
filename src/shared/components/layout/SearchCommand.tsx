import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, Search } from 'lucide-react'

import { NAV_GROUPS, type NavItem } from '@/shared/config/nav'
import { paths } from '@/shared/config/paths'
import { useCompanies } from '@/shared/hooks/useCompanies'
import { shortcutLabel } from '@/shared/lib/shortcutLabel'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/shared/components/ui/command'

type Destination = { title: string; path: string; icon: NavItem['icon']; section?: string }

function destinationsOf(item: NavItem): Destination[] {
  if (!item.children?.length) return [{ title: item.title, path: item.path, icon: item.icon }]
  return item.children.map((x) => ({ ...x, icon: item.icon, section: item.title }))
}

const DESTINATIONS: Destination[] = NAV_GROUPS.flatMap((x) => x.items).flatMap(destinationsOf)

function CompanyResults({ onSelect }: { onSelect: (path: string) => void }) {
  const { data: companies } = useCompanies()
  if (!companies) return null

  return (
    <CommandGroup heading="Spółki">
      {companies.map((x) => (
        <CommandItem
          key={x.ticker}
          value={`${x.ticker} ${x.name}`}
          onSelect={() => onSelect(paths.instruments.detail(x.ticker))}
        >
          <Building2 />
          <span className="font-medium">{x.ticker}</span>
          <span className="truncate text-muted-foreground">{x.name}</span>
        </CommandItem>
      ))}
    </CommandGroup>
  )
}

export function SearchCommand() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setIsOpen((x) => !x)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  const changeOpen = (open: boolean) => {
    setIsOpen(open)
    if (!open) setQuery('')
  }

  const openDestination = (path: string) => {
    changeOpen(false)
    navigate(path)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => changeOpen(true)}
        className="hidden h-9 w-[260px] items-center gap-2 overflow-hidden rounded-md border border-input bg-card px-2.5 text-[13px] whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none md:flex"
      >
        <Search className="size-4 shrink-0" />
        <span className="truncate">Szukaj spółki lub widoku…</span>
        <kbd className="ml-auto rounded-[4px] border bg-muted px-1.5 font-mono text-[11px]">{shortcutLabel('k')}</kbd>
      </button>

      <CommandDialog
        open={isOpen}
        onOpenChange={changeOpen}
        title="Szukaj"
        description="Szukaj spółki po tickerze lub nazwie albo przejdź do widoku aplikacji"
      >
        <Command>
          <CommandInput placeholder="Szukaj spółki lub widoku…" value={query} onValueChange={setQuery} />
          <CommandList>
            <CommandEmpty>Brak wyników.</CommandEmpty>
            {query.trim() && <CompanyResults onSelect={openDestination} />}
            <CommandGroup heading="Przejdź do">
              {DESTINATIONS.map((x) => (
                <CommandItem
                  key={x.path}
                  value={`${x.section ?? ''} ${x.title}`}
                  onSelect={() => openDestination(x.path)}
                >
                  <x.icon />
                  {x.section && <span className="text-muted-foreground">{x.section} /</span>}
                  {x.title}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
