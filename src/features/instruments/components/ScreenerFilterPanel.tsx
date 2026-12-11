import { Fragment, useId, useState, type ReactNode } from 'react'
import { cn } from 'cn'

import { Button } from '@/shared/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Input } from '@/shared/components/ui/input'
import { SCREENER_GROUPS, SCREENER_GROUP_LABEL, SCREENER_METRICS, type ScreenerMetric } from '../config/screenerMetrics'
import { NO_FILTERS, isRangeSet, type MetricRange, type ScreenerFilters } from '../utils/screenerFilter'
import { ALL_SECTORS, type SectorGroup } from '../utils/sectorFilter'
import { SectorSelect } from './SectorSelect'

export type VerdictsState = 'loading' | 'failed' | 'ready'

type ScreenerFilterPanelProps = {
  filters: ScreenerFilters
  onChange: (filters: ScreenerFilters) => void
  sectorGroups: SectorGroup[]
  verdictsState: VerdictsState
  matchingCount: number | undefined
  totalCount: number | undefined
}

const NO_RANGE: MetricRange = { min: '', max: '' }

export function ScreenerFilterPanel({
  filters,
  onChange,
  sectorGroups,
  verdictsState,
  matchingCount,
  totalCount,
}: ScreenerFilterPanelProps) {
  const filtersId = useId()
  const [isExpanded, setIsExpanded] = useState(false)
  const hasActiveFilters =
    filters.sector !== ALL_SECTORS ||
    filters.onlyPassingGate ||
    filters.onlyWatched ||
    Object.values(filters.ranges).some(isRangeSet)

  const setBound = (metric: ScreenerMetric, bound: keyof MetricRange, value: string) =>
    onChange({
      ...filters,
      ranges: { ...filters.ranges, [metric]: { ...(filters.ranges[metric] ?? NO_RANGE), [bound]: value } },
    })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filtry</CardTitle>
        {totalCount !== undefined && (
          <CardDescription aria-live="polite" className="min-h-4.5">
            {matchingCount !== undefined && `${matchingCount} z ${totalCount} spółek`}
          </CardDescription>
        )}
        <CardAction className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            aria-expanded={isExpanded}
            aria-controls={filtersId}
            onClick={() => setIsExpanded((x) => !x)}
          >
            {isExpanded ? 'Ukryj' : 'Pokaż'}
          </Button>
          <Button variant="ghost" size="sm" disabled={!hasActiveFilters} onClick={() => onChange(NO_FILTERS)}>
            Wyczyść
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent
        id={filtersId}
        className={cn(isExpanded ? 'grid' : 'hidden', 'gap-6 sm:grid-cols-2 lg:grid xl:grid-cols-1')}
      >
        <div className="grid content-start gap-6 sm:col-span-2 xl:col-span-1">
          <SectorSelect
            groups={sectorGroups}
            value={filters.sector}
            onChange={(sector) => onChange({ ...filters, sector })}
          />
          <FilterSection title="Bramka algorytmu">
            <FilterToggle
              label="Bramka algorytmu"
              options={[
                {
                  label: 'Wszystkie',
                  isSelected: !filters.onlyPassingGate,
                  onSelect: () => onChange({ ...filters, onlyPassingGate: false }),
                },
                {
                  label: 'Przechodzą bramkę',
                  isSelected: filters.onlyPassingGate,
                  isDisabled: verdictsState !== 'ready',
                  onSelect: () => onChange({ ...filters, onlyPassingGate: true }),
                },
              ]}
            />
            <div role="status" className="text-xs empty:hidden">
              {verdictsState === 'loading' && <p className="text-muted-foreground">Liczenie dzisiejszych werdyktów…</p>}
              {verdictsState === 'failed' && !filters.onlyPassingGate && (
                <p className="text-destructive">
                  Nie udało się policzyć werdyktów algorytmu. Odśwież stronę, żeby spróbować ponownie.
                </p>
              )}
            </div>
          </FilterSection>
          <FilterSection title="Spółki">
            <FilterToggle
              label="Spółki"
              options={[
                {
                  label: 'Wszystkie',
                  isSelected: !filters.onlyWatched,
                  onSelect: () => onChange({ ...filters, onlyWatched: false }),
                },
                {
                  label: 'Obserwowane',
                  isSelected: filters.onlyWatched,
                  onSelect: () => onChange({ ...filters, onlyWatched: true }),
                },
              ]}
            />
          </FilterSection>
        </div>
        {SCREENER_GROUPS.map((x) => (
          <FilterSection key={x} title={SCREENER_GROUP_LABEL[x]}>
            <div className="grid grid-cols-[minmax(7.5rem,max-content)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-2 gap-y-2">
              {SCREENER_METRICS.filter((y) => y.group === x).map(({ key, label, unit }) => {
                const labelWithUnit = unit ? `${label} ${unit}` : label
                return (
                  <Fragment key={key}>
                    <label htmlFor={`${filtersId}-${key}Min`} className="text-[13px] whitespace-nowrap">
                      {label}
                      {unit && <span className="ml-1 text-[11px] text-muted-foreground">{unit}</span>}
                    </label>
                    <BoundInput
                      id={`${filtersId}-${key}Min`}
                      name={`${key}Min`}
                      placeholder="od"
                      label={`${labelWithUnit} od`}
                      value={filters.ranges[key]?.min ?? ''}
                      onChange={(value) => setBound(key, 'min', value)}
                    />
                    <BoundInput
                      id={`${filtersId}-${key}Max`}
                      name={`${key}Max`}
                      placeholder="do"
                      label={`${labelWithUnit} do`}
                      value={filters.ranges[key]?.max ?? ''}
                      onChange={(value) => setBound(key, 'max', value)}
                    />
                  </Fragment>
                )
              })}
            </div>
          </FilterSection>
        ))}
      </CardContent>
    </Card>
  )
}

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid content-start gap-3">
      <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{title}</h2>
      {children}
    </section>
  )
}

type ToggleOption = { label: string; isSelected: boolean; isDisabled?: boolean; onSelect: () => void }

function FilterToggle({ label, options }: { label: string; options: ToggleOption[] }) {
  return (
    <div role="group" aria-label={label} className="flex gap-[3px] rounded-md bg-muted p-[3px]">
      {options.map((x) => (
        <Button
          key={x.label}
          variant="ghost"
          size="sm"
          aria-pressed={x.isSelected}
          disabled={x.isDisabled}
          onClick={x.onSelect}
          className="h-7 flex-1 text-xs text-muted-foreground hover:bg-background/60 aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm"
        >
          {x.label}
        </Button>
      ))}
    </div>
  )
}

type BoundInputProps = {
  id: string
  name: string
  placeholder: string
  label: string
  value: string
  onChange: (value: string) => void
}

function BoundInput({ id, name, placeholder, label, value, onChange }: BoundInputProps) {
  return (
    <Input
      id={id}
      name={name}
      type="number"
      inputMode="decimal"
      step="any"
      autoComplete="off"
      placeholder={placeholder}
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="[appearance:textfield] px-2 tabular-nums [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
    />
  )
}
