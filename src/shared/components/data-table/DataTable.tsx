import type { KeyboardEvent, ReactNode } from 'react'
import {
  functionalUpdate,
  useTable,
  type ColumnVisibilityState,
  type Header,
  type RowData,
  type SortDirection,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react'
import { cn } from 'cn'

import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/shared/components/ui/input-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table'
import { dataTableFeatures, type DataTableColumn, type DataTableColumnMeta } from './dataTableFeatures'

type DataTableRow = RowData & { id: string }

type DataTableProps<TData extends DataTableRow> = {
  data: TData[] | undefined
  columns: DataTableColumn<TData>[]
  isLoading: boolean
  errorMessage?: string
  emptyMessage: string
  searchPlaceholder: string
  initialSorting: SortingState
  sorting?: SortingState
  onSortingChange?: (sorting: SortingState) => void
  search?: string
  onSearchChange?: (search: string) => void
  columnVisibility?: ColumnVisibilityState
  toolbar?: ReactNode
  onRowClick: (row: TData) => void
  selectedRowId?: string
}

const NO_ROWS: never[] = []
const ALL_COLUMNS_VISIBLE: ColumnVisibilityState = {}
const PAGE_SIZES = [25, 50, 100]

const ARIA_SORT: Record<SortDirection, 'ascending' | 'descending'> = { asc: 'ascending', desc: 'descending' }

export function DataTable<TData extends DataTableRow>({
  data,
  columns,
  isLoading,
  errorMessage,
  emptyMessage,
  searchPlaceholder,
  initialSorting,
  sorting,
  onSortingChange,
  search,
  onSearchChange,
  columnVisibility = ALL_COLUMNS_VISIBLE,
  toolbar,
  onRowClick,
  selectedRowId,
}: DataTableProps<TData>) {
  const table = useTable({
    features: dataTableFeatures,
    data: data ?? NO_ROWS,
    columns,
    getRowId: (row) => row.id,
    initialState: { sorting: initialSorting, pagination: { pageIndex: 0, pageSize: PAGE_SIZES[0] } },
    state: { columnVisibility, ...(sorting === undefined ? {} : { sorting }) },
    ...(onSortingChange === undefined
      ? {}
      : { onSortingChange: (updater) => onSortingChange(functionalUpdate(updater, table.state.sorting)) }),
  })

  if (isLoading) return <Skeleton className="h-96 rounded-lg" />
  if (errorMessage)
    return (
      <Card role="alert" className="p-5 text-destructive">
        {errorMessage}
      </Card>
    )

  const rows = table.getRowModel().rows
  const rowCount = table.getPrePaginatedRowModel().rows.length
  const pageCount = Math.max(table.getPageCount(), 1)

  const renderHeaderLabel = (header: Header<typeof dataTableFeatures, TData>) => {
    if (header.isPlaceholder) return null
    if (!header.column.getCanSort()) return <table.FlexRender header={header} />
    return (
      <button
        type="button"
        className="inline-flex items-center gap-1 hover:text-foreground"
        onClick={header.column.getToggleSortingHandler()}
      >
        <table.FlexRender header={header} />
        <SortIcon direction={header.column.getIsSorted()} />
      </button>
    )
  }

  const openRowOnEnter = (event: KeyboardEvent<HTMLTableRowElement>, row: TData) => {
    if (event.key === 'Enter' && event.target === event.currentTarget) onRowClick(row)
  }

  return (
    <Card className="px-2">
      <div className="flex gap-2">
        <InputGroup className="max-w-xs">
          <InputGroupInput
            name="search"
            autoComplete="off"
            spellCheck={false}
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            value={search ?? table.state.globalFilter ?? ''}
            onChange={(event) =>
              onSearchChange ? onSearchChange(event.target.value) : table.setGlobalFilter(event.target.value)
            }
          />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>
        {toolbar}
      </div>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((x) => (
            <TableRow key={x.id}>
              {x.headers.map((y) => {
                const sortDirection = y.column.getIsSorted()
                return (
                  <TableHead
                    key={y.id}
                    className={columnClass(y.column.columnDef.meta)}
                    aria-sort={sortDirection ? ARIA_SORT[sortDirection] : undefined}
                  >
                    {renderHeaderLabel(y)}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="h-24 text-center text-muted-foreground"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((x) => (
              <TableRow
                key={x.id}
                data-state={x.id === selectedRowId ? 'selected' : undefined}
                aria-selected={selectedRowId === undefined ? undefined : x.id === selectedRowId}
                className="cursor-pointer"
                tabIndex={0}
                onClick={() => onRowClick(x.original)}
                onKeyDown={(event) => openRowOnEnter(event, x.original)}
              >
                {x.getVisibleCells().map((y) => (
                  <TableCell key={y.id} className={columnClass(y.column.columnDef.meta)}>
                    <table.FlexRender cell={y} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2 text-sm text-muted-foreground">
        <span>Pozycji: {rowCount}</span>
        <div className="flex flex-wrap items-center gap-2">
          {rowCount > PAGE_SIZES[0] && (
            <Select
              value={table.state.pagination.pageSize}
              onValueChange={(value) => table.setPageSize(value ?? PAGE_SIZES[0])}
            >
              <SelectTrigger size="sm" aria-label="Wierszy na stronie">
                <SelectValue>{(value: number) => `${value} na stronie`}</SelectValue>
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {PAGE_SIZES.map((x) => (
                  <SelectItem key={x} value={x}>
                    {x} na stronie
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <span>
            Strona {table.state.pagination.pageIndex + 1} z {pageCount}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Poprzednia
          </Button>
          <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            Następna
          </Button>
        </div>
      </div>
    </Card>
  )
}

function columnClass(meta: DataTableColumnMeta | undefined) {
  return cn(meta?.align === 'end' && 'text-right', meta?.className)
}

function SortIcon({ direction }: { direction: false | SortDirection }) {
  if (direction === 'asc') return <ArrowUp className="size-3.5" />
  if (direction === 'desc') return <ArrowDown className="size-3.5" />
  return <ArrowUpDown className="size-3.5 opacity-50" />
}
