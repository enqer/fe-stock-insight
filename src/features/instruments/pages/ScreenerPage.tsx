import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { PageHeader } from '@/shared/components/PageHeader'
import { DataTable } from '@/shared/components/data-table'
import { Button } from '@/shared/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/shared/components/ui/tabs'
import { paths } from '@/shared/config/paths'
import { useScreenerVerdicts } from '@/shared/hooks/useScreenerVerdicts'
import { useWatchlist } from '@/shared/hooks/useWatchlist'
import { ScreenerFilterPanel, type VerdictsState } from '../components/ScreenerFilterPanel'
import { screenerColumnVisibility, screenerColumns, type ScreenerRow } from '../components/screenerColumns'
import { SCREENER_GROUPS, SCREENER_GROUP_LABEL, type ScreenerGroup } from '../config/screenerMetrics'
import { SCREENER_PRESETS } from '../config/screenerPresets'
import { useScreener } from '../hooks/useScreener'
import { NO_FILTERS, matchesRanges, matchesSearch, type ScreenerFilters } from '../utils/screenerFilter'
import {
  DEFAULT_SORTING,
  screenerSearchParams,
  screenerUrlStateFrom,
  type ScreenerUrlState,
} from '../utils/screenerUrlState'
import { matchesSector, sectorGroups } from '../utils/sectorFilter'

const REPLACE_URL_IMMEDIATELY = { replace: true, flushSync: true } as const

export function ScreenerPage() {
  const navigate = useNavigate()
  const { data: companies, isPending, isError } = useScreener()
  const { data: verdicts, isError: haveVerdictsFailed } = useScreenerVerdicts()
  const { data: watchlist, isPending: isWatchlistPending, isError: hasWatchlistFailed } = useWatchlist()
  const [searchParams, setSearchParams] = useSearchParams()
  const urlState = useMemo(() => screenerUrlStateFrom(searchParams), [searchParams])
  const { filters, view, sorting, search } = urlState
  const changeUrlState = (change: Partial<ScreenerUrlState>) =>
    setSearchParams(screenerSearchParams({ ...urlState, ...change }), REPLACE_URL_IMMEDIATELY)

  const rows = useMemo(() => {
    const verdictByTicker = new Map(verdicts?.map((x) => [x.ticker, x]))
    return companies?.map((x): ScreenerRow => ({
      ...x,
      id: x.ticker,
      verdict: verdicts ? (verdictByTicker.get(x.ticker) ?? null) : undefined,
    }))
  }, [companies, verdicts])
  const groups = useMemo(() => sectorGroups(companies ?? []), [companies])
  const watchedTickers = useMemo(() => new Set(watchlist), [watchlist])
  const visibleRows = useMemo(
    () =>
      rows?.filter(
        (x) =>
          matchesSearch(x, search) &&
          matchesSector(x, filters.sector) &&
          matchesRanges(x, filters.ranges) &&
          (!filters.onlyPassingGate || x.verdict?.gateReason === 'Passed') &&
          (!filters.onlyWatched || watchedTickers.has(x.ticker)),
      ),
    [rows, search, filters, watchedTickers],
  )
  const columnVisibility = useMemo(() => screenerColumnVisibility(view, filters.ranges), [view, filters.ranges])
  const verdictsState: VerdictsState = verdicts ? 'ready' : haveVerdictsFailed ? 'failed' : 'loading'
  const companiesError =
    isError && !companies ? 'Nie udało się pobrać danych screenera. Odśwież stronę albo spróbuj za chwilę.' : undefined
  const verdictsError =
    filters.onlyPassingGate && verdictsState === 'failed'
      ? 'Nie udało się policzyć werdyktów algorytmu. Odśwież stronę albo wyłącz filtr bramki.'
      : undefined
  const watchlistError =
    filters.onlyWatched && hasWatchlistFailed && !watchlist
      ? 'Nie udało się pobrać obserwowanych spółek. Odśwież stronę albo pokaż wszystkie spółki.'
      : undefined
  const isTableLoading =
    isPending || (filters.onlyPassingGate && verdictsState === 'loading') || (filters.onlyWatched && isWatchlistPending)
  const tableError = companiesError ?? verdictsError ?? watchlistError
  const currentQuery = screenerSearchParams(urlState).toString()
  const isPresetActive = (presetFilters: ScreenerFilters) =>
    screenerSearchParams({ ...urlState, filters: presetFilters }).toString() === currentQuery

  return (
    <>
      <PageHeader
        title="Screener"
        description="Spółki według wyceny, rentowności, wzrostu i dzisiejszego werdyktu algorytmu."
        actions={
          <div role="group" aria-label="Gotowe screeny" className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Gotowe screeny:</span>
            {SCREENER_PRESETS.map((x) => {
              const isActive = isPresetActive(x.filters)
              return (
                <Button
                  key={x.label}
                  variant={isActive ? 'secondary' : 'outline'}
                  size="sm"
                  aria-pressed={isActive}
                  onClick={() =>
                    changeUrlState(
                      isActive
                        ? { filters: NO_FILTERS, sorting: DEFAULT_SORTING }
                        : { filters: x.filters, sorting: x.sorting, search: '' },
                    )
                  }
                >
                  {x.label}
                </Button>
              )
            })}
          </div>
        }
      />
      <div className="grid items-start gap-4 xl:grid-cols-[19rem_minmax(0,1fr)] 2xl:grid-cols-[24rem_minmax(0,1fr)]">
        <ScreenerFilterPanel
          filters={filters}
          onChange={(next) => changeUrlState({ filters: next })}
          sectorGroups={groups}
          verdictsState={verdictsState}
          matchingCount={isTableLoading || tableError ? undefined : visibleRows?.length}
          totalCount={rows?.length}
        />
        <DataTable
          data={visibleRows}
          columns={screenerColumns}
          columnVisibility={columnVisibility}
          onRowClick={(row) => navigate(paths.instruments.detail(row.ticker))}
          isLoading={isTableLoading}
          errorMessage={tableError}
          emptyMessage="Żadna spółka nie spełnia filtrów."
          searchPlaceholder="Szukaj po nazwie lub tickerze"
          initialSorting={DEFAULT_SORTING}
          sorting={sorting}
          onSortingChange={(next) => changeUrlState({ sorting: next })}
          search={search}
          onSearchChange={(next) => changeUrlState({ search: next })}
          toolbar={
            <Tabs value={view} onValueChange={(next) => changeUrlState({ view: next as ScreenerGroup })}>
              <TabsList aria-label="Kolumny tabeli" className="rounded-md">
                {SCREENER_GROUPS.map((x) => (
                  <TabsTrigger key={x} value={x} className="rounded-sm px-2.5 text-xs">
                    {SCREENER_GROUP_LABEL[x]}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          }
        />
      </div>
    </>
  )
}
